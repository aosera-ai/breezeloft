import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bath, BedDouble, Check, ChevronDown, Users, Waves } from "lucide-react";
import { articles, experiences, photos, questions, villas } from "../content";
import { Inquiry } from "../inquiry";
import { AnimatedContent } from "../motion";
import { Action, PageIntro, PhotoFrame, StayBanner, StoryCard, VillaCards } from "../ui";

const sections = { experiences: "Experiences", services: "Services", journal: "Journal", contact: "Contact", legals: "Privacy & terms" };
type RouteProps = { params: Promise<{ path: string[] }>; searchParams: Promise<{ house?: string | string[] }> };

export function generateStaticParams() {
  return [
    ...Object.keys(sections).map(section => ({ path: [section] })),
    ...villas.map(villa => ({ path: ["villas", villa.slug] })),
    ...articles.map(article => ({ path: ["journal", article.slug] })),
  ];
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const [section, slug] = (await params).path;
  if (section === "villas" && slug) {
    const villa = villas.find(item => item.slug === slug);
    return villa ? { title: villa.name, description: villa.intro } : {};
  }
  if (section === "journal" && slug) return { title: articles.find(item => item.slug === slug)?.name };
  return { title: sections[section as keyof typeof sections] };
}

function FrequentlyAskedQuestions() {
  return (
    <section className="section container faq">
      <div data-reveal><p className="eyebrow"><span className="small-dot" /> Before you arrive</p><h2>Good <em>to know.</em></h2></div>
      <div className="faq-list" data-reveal>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<ChevronDown size={18} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Experiences() {
  return <>
    <PageIntro label="Experiences" title={<>Days that go <em>at your pace.</em></>}>
      <p>From an early surf to a quiet afternoon on the terrace, spend your time by the bay however you like.</p>
    </PageIntro>
    <div className="container experience-grid">
      {experiences.map(item => (
        <article className="experience-card" key={item.name} data-reveal>
          <PhotoFrame image={item.image} />
          <h2>{item.name}</h2>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
    <StayBanner />
  </>;
}

function Services() {
  const serviceList = [
    ["At the house", "A kitchen where you can cook, indoor and outdoor places to gather, and a host to help you get settled."],
    ["Meals at home", "Ask about a private cook, help with groceries, or a special dinner for the whole table."],
    ["Getting around", "Tell us your arrival plans and ask about airport transfers, local drivers, or transport to an activity."],
  ];
  return <>
    <PageIntro label="Services" title={<>Come for the coast.<br /><em>Settle right in.</em></>}>
      <p>We can help with the details that make a stay easier, from getting to the house to planning dinner.</p>
    </PageIntro>
    <div className="feature">
      <PhotoFrame image={photos.room} sizes="(max-width: 760px) 100vw, 52vw" />
      <div className="feature-copy service-list" data-reveal>
        {serviceList.map(([title, description]) => <div key={title}><h2>{title}</h2><p>{description}</p></div>)}
      </div>
    </div>
    <FrequentlyAskedQuestions />
    <StayBanner />
  </>;
}

function Journal() {
  return <>
    <PageIntro label="Journal" title={<>Notes <em>from the bay.</em></>}>
      <p>Stories from around the coast, with ideas for what to eat, where to walk, and how to spend a morning.</p>
    </PageIntro>
    <div className="container story-grid inner-grid">
      {articles.map(article => <StoryCard key={article.slug} {...article} href={`/journal/${article.slug}`} />)}
    </div>
    <StayBanner />
  </>;
}

function Contact({ initialHouse }: { initialHouse?: string }) {
  const configured = process.env.BREEZE_LOFT_BOOKING_EMAIL?.trim();
  const recipient = configured && /^[^\s@?&#,]+@[^\s@?&#,]+\.[^\s@?&#,]+$/.test(configured) ? configured : undefined;
  return <>
    <PageIntro label="Contact & reservations" title={<>Tell us about <em>your stay.</em></>}>
      <p>Share your dates and group size to put together a reservation inquiry.</p>
    </PageIntro>
    <div className="container contact-grid">
      <Inquiry key={initialHouse} initialHouse={initialHouse} recipient={recipient} />
      <aside>
        <PhotoFrame image={photos.house} sizes="(max-width: 760px) 100vw, 34vw" />
        <p className="eyebrow"><span className="small-dot" /> Breeze Loft</p>
        <p>Sayulita, Nayarit, Mexico</p>
        {recipient && <a href={`mailto:${recipient}`}>{recipient}</a>}
      </aside>
    </div>
    <FrequentlyAskedQuestions />
  </>;
}

function Legals() {
  return <>
    <PageIntro label="Breeze Loft" title={<>Privacy <em>&amp; terms.</em></>} />
    <div className="container prose legal-copy">
      <h2>Your inquiry</h2>
      <p>The inquiry form prepares a draft in your browser. The details are sent only if you choose to send the draft through your email app.</p>
      <h2>Reservations</h2>
      <p>An inquiry is a request for information. Confirm availability, pricing and cancellation terms directly with the host before making arrangements.</p>
      <h2>Property photography</h2>
      <p>The photography on this site is illustrative. Verify property features and amenities with the host before reserving.</p>
    </div>
  </>;
}

function Villa({ villa }: { villa: (typeof villas)[number] }) {
  return <>
    <PageIntro label={villa.setting} title={villa.name}>
      <p>{villa.intro}</p>
      <div className="villa-facts">
        <span><Users size={17} /> {villa.guests} guests</span>
        <span><BedDouble size={17} /> {villa.bedrooms} bedrooms</span>
        <span><Bath size={17} /> {villa.bathrooms} bathrooms</span>
        <span><Waves size={17} /> {villa.pool} pool</span>
      </div>
      <Action href={`/contact?house=${villa.slug}`}>Ask about this house</Action>
    </PageIntro>
    <div className="container">
      <PhotoFrame image={villa.image} className="detail-photo" sizes="(max-width: 700px) 100vw, 90vw" />
      <div className="detail-copy" data-reveal>
        <div><p className="eyebrow">At the house</p><h2>Room <em>to unwind.</em></h2><p>{villa.description}</p></div>
        <ul className="amenities">{villa.amenities.map(amenity => <li key={amenity}><Check size={18} />{amenity}</li>)}</ul>
      </div>
      <section className="section related">
        <div className="section-heading" data-reveal><h2>Explore <em>the other houses.</em></h2></div>
        <VillaCards items={villas.filter(item => item.slug !== villa.slug)} />
      </section>
    </div>
    <StayBanner />
  </>;
}

function Article({ article }: { article: (typeof articles)[number] }) {
  return <>
    <PageIntro label={article.category} title={article.name}>
      <Link href="/journal" className="text-link"><ArrowLeft size={17} /> Back to journal</Link>
    </PageIntro>
    <article className="container article">
      <div className="photo-frame detail-photo"><Image src={article.image.src} alt={article.image.alt} fill sizes="90vw" /></div>
      <div className="prose">{article.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    </article>
    <StayBanner />
  </>;
}

export default async function InnerPage({ params, searchParams }: RouteProps) {
  const { path } = await params;
  const [section, slug] = path;
  if (path.length > 2) notFound();

  if (slug) {
    const villa = section === "villas" ? villas.find(item => item.slug === slug) : undefined;
    const article = section === "journal" ? articles.find(item => item.slug === slug) : undefined;
    if (villa) return <AnimatedContent><Villa villa={villa} /></AnimatedContent>;
    if (article) return <AnimatedContent><Article article={article} /></AnimatedContent>;
    notFound();
  }

  switch (section) {
    case "experiences": return <AnimatedContent><Experiences /></AnimatedContent>;
    case "services": return <AnimatedContent><Services /></AnimatedContent>;
    case "journal": return <AnimatedContent><Journal /></AnimatedContent>;
    case "legals": return <AnimatedContent><Legals /></AnimatedContent>;
    case "contact": {
      const { house } = await searchParams;
      const initialHouse = villas.find(villa => villa.slug === house)?.slug;
      return <AnimatedContent><Contact initialHouse={initialHouse} /></AnimatedContent>;
    }
    default: notFound();
  }
}
