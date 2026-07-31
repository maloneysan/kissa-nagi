import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "喫茶 凪｜珈琲と、余白。",
  description: "街の小さな路地にある、珈琲と季節の菓子の店。ポートフォリオ用の架空店舗サイトです。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}
