"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navigation } from "./content";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Breeze Loft home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>Breeze Loft</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);

  function active(href: string) {
    return href.startsWith("/#") ? undefined : pathname === href || pathname.startsWith(href + "/") ? "page" as const : undefined;
  }

  return (
    <header className="site-header">
      <div onClick={() => setOpen(false)}><Brand /></div>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(({ href, label }) => <Link key={href} href={href} aria-current={active(href)}>{label}</Link>)}
      </nav>
      <Link className="button header-book" href="/contact">Book your stay <ArrowUpRight size={15} /></Link>
      <button ref={toggle} className="menu-toggle" type="button" aria-controls="mobile-nav" aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(value => !value)}>
        {open ? <X /> : <Menu />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation"
            initial={{ opacity: 0, y: reduced ? 0 : -8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: reduced ? 0 : 0.2 }}>
            {navigation.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={active(href)} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={17} /></Link>
            ))}
            <Link className="button" href="/contact" onClick={() => setOpen(false)}>Book your stay <ArrowUpRight size={16} /></Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
