"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { lockScroll, scrollToY, unlockScroll } from "@/lib/scroll";
import MobileMenu from "@/components/MobileMenu";

export const LINKS = [
  { label: "Projekti", href: "/#projekti" },
  { label: "Stanovi", href: "/stanovi" },
  { label: "O nama", href: "/o-nama" },
  { label: "Kontakt", href: "/kontakt" },
];

/** Redosled ulaska stavke kad se header pojavi (--i u globals.css). */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

type Props = {
  /** "dark": providan header preko hero slike (HomeHeroScrolled). */
  tone?: "light" | "dark";
  /** Do ovog skrola (px) header je uvek vidljiv, npr. dok je hero pinovan. */
  hold?: number;
};

/**
 * Fiksiran header: skriva se pri skrolu na dole, pojavljuje se pri skrolu na gore,
 * bilo gde na stranici (DECISIONS.md).
 */
export default function Header({ tone = "light", hold = 0 }: Props) {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false); // meni za ekrane do 1000 px
  const headerRef = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  // Dok je meni otvoren, header je svetao i vidljiv
  const dark = tone === "dark" && !open;

  const close = (focusButton = true) => {
    setOpen(false);
    if (focusButton) menuBtn.current?.focus();
  };

  // Otvoren meni: zaključan skrol, fokus na prvi link, Esc zatvara, Tab ostaje u meniju
  useEffect(() => {
    if (!open) return;
    lockScroll();
    headerRef.current?.querySelector<HTMLElement>("#mobilni-meni a")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !headerRef.current) return;
      const els = [...headerRef.current.querySelectorAll<HTMLElement>("a[href], button")].filter(
        (el) => el.getClientRects().length > 0
      );
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Na širem ekranu (preko 1000 px) meni nestaje, pa se zatvara
    const mq = window.matchMedia("(min-width: 1001px)");
    const onWide = () => mq.matches && setOpen(false);

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
      unlockScroll();
    };
  }, [open]);

  // Link iz menija: zatvori meni; sekcija na ovoj strani se dostiže blagim skrolom
  const onMenuLink = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.startsWith("/#") ? href.slice(2) : null;
    const target = id ? document.getElementById(id) : null;
    close(false);
    if (!target) return; // druga stranica: običan link
    e.preventDefault();
    setTimeout(() => scrollToY(target.getBoundingClientRect().top + window.scrollY), 50);
  };

  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        setHidden(y > hold && self.direction === 1);
      },
    });
    return () => st.kill();
  }, { dependencies: [hold], revertOnUpdate: true });

  // Hover i fokus: tamnija zlatna na svetlom, svetla zlatna preko slike
  const linkTone = dark
    ? "hover:text-gold-light focus-visible:outline-gold-light"
    : "hover:text-gold-ink";

  return (
    <header
      ref={headerRef}
      data-hidden={hidden && !open}
      className={`nk-header fixed inset-x-0 top-0 z-50 ${dark ? "bg-paper/0" : "bg-paper"}`}
    >
      <nav
        aria-label="Glavna navigacija"
        className="relative z-50 flex h-[76px] items-center justify-between gap-8 px-6 md:px-20"
      >
        <Link
          href="/"
          aria-label="Nikmar gradnja, početna"
          className={`nk-hitem flex items-center ${linkTone}`}
          style={order(0)}
        >
          {/* Pun logo (desktop): crni i beli se pretapaju */}
          <span className="relative hidden h-14 w-[63px] md:block">
            <Image
              src="/logo/nikmar-logo-crno.png"
              alt=""
              width={61}
              height={56}
              loading="eager"
              className={`absolute top-0 left-0 h-14 w-auto transition-opacity duration-[450ms] ease-[ease] ${
                dark ? "opacity-0" : "opacity-100"
              }`}
            />
            <Image
              src="/logo/nikmar-logo-belo.png"
              alt=""
              width={62}
              height={56}
              loading="eager"
              className={`absolute top-0 left-0 h-14 w-auto transition-opacity duration-[450ms] ease-[ease] ${
                dark ? "opacity-100" : "opacity-0"
              }`}
            />
          </span>
          {/* Znak (mobilni) */}
          <Image
            src="/logo/nikmar-znak.png"
            alt=""
            width={22}
            height={40}
            loading="eager"
            className="block h-10 w-auto md:hidden"
          />
        </Link>

        <div className="flex items-center gap-10">
          <div
            className={`flex items-center gap-10 text-[15px] font-normal transition-colors duration-[450ms] ease-[ease] max-nav:hidden ${
              dark ? "text-paper" : "text-olive"
            }`}
          >
            {LINKS.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                className={`nk-ul nk-hitem ${linkTone}`}
                style={order(i + 1)}
              >
                {l.label}
              </a>
            ))}
          </div>

          <span className={`nk-hitem flex max-md:hidden ${open ? "invisible" : ""}`} style={order(LINKS.length + 1)}>
            <a
              href="/kontakt"
              // Svetlo: maslinasto dugme, hover zlatno. Preko slike: svetlo zlatno dugme, hover belo.
              className={`flex h-11 items-center rounded-[2px] border px-6 text-[15px] font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-300 ease-[ease] ${
                dark
                  ? "border-gold-light bg-gold-light text-olive hover:border-paper hover:bg-paper hover:text-olive focus-visible:outline-gold-light"
                  : "border-olive bg-olive text-paper hover:border-gold-ink hover:bg-gold-ink hover:text-paper"
              }`}
            >
              Zakažite razgovor
            </a>
          </span>

          {/* Meni za ekrane do 1000 px: dve linije se pretvore u X */}
          <span className="nk-hitem flex nav:hidden" style={order(1)}>
            <button
              ref={menuBtn}
              type="button"
              aria-label={open ? "Zatvori meni" : "Otvori meni"}
              aria-expanded={open}
              aria-controls="mobilni-meni"
              onClick={() => (open ? close() : setOpen(true))}
              className={`flex h-11 w-11 cursor-pointer items-center justify-end border-0 bg-transparent p-0 transition-colors duration-[450ms] ease-[ease] ${
                dark ? "text-paper focus-visible:outline-gold-light" : "text-olive"
              }`}
            >
              <span aria-hidden="true" className="relative block h-[9px] w-[26px]">
                <span
                  className={`absolute top-0 left-0 h-px w-full bg-current transition-transform duration-[450ms] ease-mask ${
                    open ? "translate-y-1 rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-[450ms] ease-mask ${
                    open ? "-translate-y-1 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </span>
        </div>
      </nav>

      <MobileMenu open={open} links={LINKS} onLink={onMenuLink} />
    </header>
  );
}
