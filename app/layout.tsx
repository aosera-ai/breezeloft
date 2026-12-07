import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { navigation } from "./content";
import { Brand, Header } from "./header";
import "./styles.css";

export const metadata: Metadata = {
  title: { default: "Breeze Loft — Villas on the Pacific Coast", template: "%s | Breeze Loft" },
  description: "Three private coastal villas overlooking the Pacific in Nayarit, Mexico. Find your house and plan a stay with Breeze Loft.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="footer-top">
            <div><Brand /><p>Private villas on Mexico’s Pacific coast.</p></div>
            <nav aria-label="Footer navigation">
              {navigation.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
            <Link href="/contact" className="footer-book">Plan your stay <ArrowUpRight size={19} /></Link>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Breeze Loft</span><Link href="/legals">Privacy &amp; terms</Link></div>
        </footer>
      </body>
    </html>
  );
}
