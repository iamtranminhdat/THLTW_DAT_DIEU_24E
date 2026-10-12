import { Be_Vietnam_Pro } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import { AuthProvider } from "@/components/AuthContext";
import BootstrapJs from "@/components/BootstrapJs";

const font = Be_Vietnam_Pro({
  variable: "--font-be",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Cơm Gia Đình",
  description: "Cơm nhà nấu, giao nóng tận nơi",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={font.variable} data-scroll-behavior="smooth">
      <body>
        <AuthProvider><CartProvider>{children}</CartProvider></AuthProvider>
        <BootstrapJs />
      </body>
    </html>
  );
}
