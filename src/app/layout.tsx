import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Freelancer Rate Calculator | Fiyat Hesaplayıcı",
  description: "Calculate your freelance rates and generate a professional PDF proposal. Free tool for freelancers.",
  keywords: "freelancer fiyat, freelance rate calculator, teklif hesaplama, freelance Turkey",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased min-h-screen" style={{ background: '#0a0a0f', color: '#f0f0f5' }}>
        {children}
      </body>
    </html>
  );
}
