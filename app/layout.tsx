import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Refill Map - Find Free Water Refill Stations in Japan",
  description: "Discover free water refill stations across Japan. Reduce plastic waste and contribute to a sustainable future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
