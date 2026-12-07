import Link from "next/link";
import { ArrowDown, MapPin } from "lucide-react";
import { articles, photos } from "./content";
import { AnimatedContent, HeroSlides } from "./motion";
import { Action, PhotoFrame, StayBanner, StoryCard, TextLink, VillaCards } from "./ui";

export default function Home() {
  return (
    <AnimatedContent>
      <section className="hero" aria-label="Breeze Loft villas">
        <HeroSlides />
        <div className="hero-gradient" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow hero-location" data-enter><MapPin size={15} /> Sayulita, Mexico</p>
          <h1 data-enter>A slower kind<br />of <em>escape.</em></h1>
          <p className="hero-intro" data-enter>Three private villas on Mexico’s Pacific coast.</p>
          <div data-enter><Action href="/#houses" className="button-light">Explore the houses</Action></div>
        </div>
      </section>
      <div className="hero-caption">
        <span><span className="small-dot" /> The Pacific coast of Mexico</span>
        <Link href="/#houses" aria-label="Scroll to the houses">Explore below <ArrowDown size={15} /></Link>
      </div>

      <section className="section container" id="houses">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow"><span className="small-dot" /> The houses</p><h2>Three ways <em>to stay.</em></h2></div>
          <p>Wake up above the water, in a sheltered garden, or with the whole bay at your doorstep.</p>
        </div>
        <VillaCards />
      </section>

      <section className="feature">
        <PhotoFrame image={photos.coast} sizes="(max-width: 760px) 100vw, 52vw" />
        <div className="feature-copy" data-reveal>
          <p className="eyebrow"><span className="small-dot" /> Experiences</p>
          <h2>Make the day <em>your own.</em></h2>
          <p>Take a surf lesson, see the bay by boat, or follow a trail inland. We can help you find a local guide and make the arrangements.</p>
          <TextLink href="/experiences">Explore experiences</TextLink>
        </div>
      </section>

      <section className="container service-strip" data-reveal>
        <div><p className="eyebrow"><span className="small-dot" /> Services</p><h2>Settle <em>right in.</em></h2></div>
        <p>Ask about airport transfers, stocking the kitchen, or dinner at the house.</p>
        <TextLink href="/services">See what we can arrange</TextLink>
      </section>

      <section className="section container">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow"><span className="small-dot" /> The journal</p><h2>Notes <em>from the bay.</em></h2></div>
          <TextLink href="/journal">Read the journal</TextLink>
        </div>
        <div className="story-grid">
          {[articles[0], articles[2], articles[6]].map(article => <StoryCard key={article.slug} {...article} href={`/journal/${article.slug}`} />)}
        </div>
      </section>
      <StayBanner />
    </AnimatedContent>
  );
}
