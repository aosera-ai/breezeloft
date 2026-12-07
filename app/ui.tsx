import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BedDouble, Users } from "lucide-react";
import { photos, villas } from "./content";

type Photo = (typeof photos)[keyof typeof photos];

export function PhotoFrame({ image, className = "", sizes = "(max-width: 700px) 100vw, 34vw" }: {
  image: Photo; className?: string; sizes?: string;
}) {
  return (
    <div className={`photo-frame ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} />
    </div>
  );
}

export function Action({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <Link href={href} className={`button ${className}`}>{children}<ArrowUpRight size={16} /></Link>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-link">{children}<ArrowUpRight size={17} /></Link>;
}

export function VillaCards({ items = villas }: { items?: typeof villas }) {
  return (
    <div className="villa-grid">
      {items.map(villa => (
        <Link className="villa-card" key={villa.slug} href={`/villas/${villa.slug}`} data-reveal>
          <PhotoFrame image={villa.image} />
          <div className="villa-card-body">
            <div>
              <p className="eyebrow">{villa.setting}</p>
              <h3>{villa.name}</h3>
            </div>
            <span className="round-button"><ArrowUpRight size={20} /></span>
          </div>
          <div className="villa-facts">
            <span><Users size={16} /> {villa.guests} guests</span>
            <span><BedDouble size={16} /> {villa.bedrooms} bedrooms</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function PageIntro({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="page-intro container">
      <p data-enter className="eyebrow"><span className="small-dot" />{label}</p>
      <h1 data-enter>{title}</h1>
      {children && <div data-enter className="page-description">{children}</div>}
    </header>
  );
}

export function StayBanner() {
  return (
    <section className="stay-banner" data-reveal>
      <div>
        <p className="eyebrow"><span className="small-dot" /> Breeze Loft · Nayarit</p>
        <h2>See you <em>by the sea.</em></h2>
      </div>
      <Action href="/contact" className="button-light">Plan your stay</Action>
    </section>
  );
}

export function StoryCard({ name, image, category, href }: { name: string; image: Photo; category: string; href: string }) {
  return (
    <Link className="story-card" href={href} data-reveal>
      <PhotoFrame image={image} />
      <p className="eyebrow">{category}</p>
      <h3>{name}<ArrowRight size={19} /></h3>
    </Link>
  );
}
