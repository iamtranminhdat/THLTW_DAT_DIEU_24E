<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Xác nhận đơn hàng</title>
</head>
<body style="margin:0;padding:24px;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif;color:#292524;">
    @php
        $subtotal = (float) $order->details->sum('amount');
        $shippingFee = (float) ($order->shipping_fee ?? 0);
        $grandTotal = $subtotal + $shippingFee;
        $orderNumber = str_pad((string) $order->id, 4, '0', STR_PAD_LEFT);
    @endphp
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #eee;border-radius:12px;overflow:hidden;">
        <tr>
            <td style="padding:28px 32px;background:#d52632;color:#fff;">
                <div style="font-size:13px;letter-spacing:1px;text-transform:uppercase;opacity:.9;">Cơm Gia Đình</div>
                <h1 style="margin:10px 0 0;font-size:24px;line-height:1.3;">Đã nhận thanh toán</h1>
            </td>
        </tr>
        <tr>
            <td style="padding:28px 32px 16px;">
                <p style="margin:0 0 12px;">Chào {{ $order->name }},</p>
                <p style="margin:0;color:#57534e;line-height:1.6;">Thanh toán cho đơn hàng <strong>#{{ $orderNumber }}</strong> đã hoàn tất. Dưới đây là chi tiết đơn hàng của bạn.</p>
            </td>
        </tr>
        <tr>
            <td style="padding:8px 32px 20px;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
                    <thead>
                        <tr style="background:#faf7f6;text-align:left;">
                            <th style="padding:12px 10px;border-bottom:1px solid #eee;">Món ăn</th>
                            <th style="padding:12px 10px;border-bottom:1px solid #eee;text-align:center;">SL</th>
                            <th style="padding:12px 10px;border-bottom:1px solid #eee;text-align:right;">Thành tiền</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($order->details as $detail)
                            <tr>
                                <td style="padding:12px 10px;border-bottom:1px solid #f0eeec;">{{ $detail->product?->name ?? 'Món ăn' }}</td>
                                <td style="padding:12px 10px;border-bottom:1px solid #f0eeec;text-align:center;">{{ $detail->qty }}</td>
                                <td style="padding:12px 10px;border-bottom:1px solid #f0eeec;text-align:right;white-space:nowrap;">{{ number_format((float) $detail->amount, 0, ',', '.') }}đ</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </td>
        </tr>
        <tr>
            <td style="padding:0 32px 24px;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
                    <tr><td style="padding:7px 0;color:#57534e;">Tạm tính</td><td style="padding:7px 0;text-align:right;">{{ number_format($subtotal, 0, ',', '.') }}đ</td></tr>
                    <tr><td style="padding:7px 0;color:#57534e;">Phí giao hàng</td><td style="padding:7px 0;text-align:right;">{{ number_format($shippingFee, 0, ',', '.') }}đ</td></tr>
                    <tr><td style="padding:14px 0 0;border-top:1px solid #ddd;font-size:18px;font-weight:bold;">Tổng thanh toán</td><td style="padding:14px 0 0;border-top:1px solid #ddd;text-align:right;font-size:18px;font-weight:bold;color:#d52632;">{{ number_format($grandTotal, 0, ',', '.') }}đ</td></tr>
                </table>
            </td>
        </tr>
        <tr>
            <td style="padding:20px 32px;background:#faf7f6;font-size:13px;color:#78716c;line-height:1.6;">
                <strong style="color:#44403c;">Địa chỉ giao hàng</strong><br>
                {{ $order->name }} · {{ $order->phone }}<br>
                {{ $order->address }}
                @if ($order->note)
                    <br><strong style="color:#44403c;">Ghi chú:</strong> {{ $order->note }}
                @endif
                <br><br>Cảm ơn bạn đã đặt món tại Cơm Gia Đình.
            </td>
        </tr>
    </table>
</body>
</html>
