import type { Metadata } from "next";
import "./globals.css";
import ReduxProvider from "@/store/provider";

export const metadata: Metadata = {
  title: "PayFlow Gateway",
  description: "Payment Gateway",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
