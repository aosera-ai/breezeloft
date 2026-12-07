"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { photos } from "./content";

const slides = [photos.hero, photos.house, photos.coast];

export function HeroSlides() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  function changeSlide(offset: number) {
    setIndex(current => (current + offset + slides.length) % slides.length);
  }

  return (
    <>
      <div className="hero-photos" data-parallax>
        {slides.map(({ src, alt }, position) => (
          <motion.div className="hero-photo" key={src} initial={false}
            animate={{ opacity: index === position ? 1 : 0, scale: reduced || index === position ? 1 : 1.045 }}
            transition={{ duration: reduced ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden={index !== position}>
            <Image src={src} alt={alt} fill priority={position === 0} sizes="(max-width: 700px) 100vw, 94vw" />
          </motion.div>
        ))}
      </div>
      <div className="hero-controls" aria-label="Bay photography">
        <span className="slide-number" aria-live="polite" aria-label={`Photo ${index + 1} of ${slides.length}`}>
          0{index + 1} <span>/</span> 0{slides.length}
        </span>
        <button className="round-button" type="button" onClick={() => changeSlide(-1)} aria-label="Previous photo"><ArrowLeft size={18} /></button>
        <button className="round-button" type="button" onClick={() => changeSlide(1)} aria-label="Next photo"><ArrowRight size={18} /></button>
      </div>
    </>
  );
}

export function AnimatedContent({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia(root);
    gsap.registerPlugin(ScrollTrigger);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-enter]", { y: 28, opacity: 0, duration: 0.92, stagger: 0.13, ease: "power3.out", clearProps: "opacity,transform" });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(element => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(element, {
          y: 30, opacity: 0, duration: 0.78, ease: "power2.out", clearProps: "opacity,transform",
          scrollTrigger: { trigger: element, start: "top 94%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach(element => {
        gsap.to(element, {
          yPercent: 10, ease: "none",
          scrollTrigger: { trigger: element.parentElement, start: "top top", end: "bottom top", scrub: true },
        });
      });
    });

    return () => media.revert();
  }, []);

  return <div ref={root}>{children}</div>;
}
