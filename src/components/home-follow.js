'use client'
import { useEffect, useState } from 'react';
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navigation from "./Navigation";
import Logo from "./Logo";

// Site header: sits transparently in crisp white over the deep forest-green homepage hero,
// then transitions to a frosted light bar once the page scrolls (and on light subpages).
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const onDarkHero = pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-[background-color,border-color,backdrop-filter,color] duration-300 border-b ${
        scrolled
          ? 'bg-canvas/85 backdrop-blur-xl border-line text-ink'
          : onDarkHero
            ? 'bg-transparent border-transparent text-white'
            : 'bg-transparent border-transparent text-ink'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <Link href="/" className="relative z-[60] flex items-center" aria-label="Casa Dev home">
          <Logo inverted={onDarkHero} />
        </Link>
        <Navigation darkHero={onDarkHero} />
      </div>
    </header>
  );
}
