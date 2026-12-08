import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { tagline } from "@/lib/content";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "South Florida Loop",
    template: "%s · South Florida Loop",
  },
  description: tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${barlow.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <SiteNav />
        <div className="flex min-h-full flex-col md:pl-[88px]">
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
