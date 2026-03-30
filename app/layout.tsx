import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";



export const metadata: Metadata = {
  title: "Trading Bot",
  description: "Crypto screener App with a built-in High frequency terminal & Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark"

    >
      <body >
        <Header />
        {children}
      </body>
    </html>
  );
}
