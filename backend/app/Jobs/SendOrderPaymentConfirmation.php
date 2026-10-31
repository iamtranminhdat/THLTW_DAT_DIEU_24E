<?php

namespace App\Jobs;

use App\Mail\OrderPaymentConfirmed;
use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class SendOrderPaymentConfirmation implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 1;

    public int $timeout = 30;

    public function __construct(public int $orderId)
    {
    }

    public function handle(): void
    {
        try {
            $order = Order::query()->with('details.product')->find($this->orderId);
            if (! $order || blank($order->email)) {
                Log::warning('Order confirmation email skipped because the order or email address is missing.', ['order_id' => $this->orderId]);

                return;
            }

            Log::info('Sending order payment confirmation email.', ['order_id' => $this->orderId]);
            Mail::to($order->email)->send(new OrderPaymentConfirmed($order));
            Log::info('Order payment confirmation email sent.', ['order_id' => $this->orderId]);
        } catch (\Throwable $exception) {
            Log::error('Could not send order payment confirmation email.', [
                'order_id' => $this->orderId,
                'error' => $exception->getMessage(),
            ]);
        }
    }
}
