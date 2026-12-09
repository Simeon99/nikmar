"use client";

import type { CSSProperties, MouseEvent } from "react";

type Link = { label: string; href: string };

type Props = {
  open: boolean;
  links: Link[];
  onLink: (e: MouseEvent<HTMLAnchorElement>, href: string) => void;
};

/**
 * Meni preko celog ekrana za ekrane do 1000 px (DECISIONS.md, „Meni“).
 * Otkriva se maskom odozgo, linkovi ulaze jedan za drugim (stilovi .nk-menu u globals.css).
 */
export default function MobileMenu({ open, links, onLink }: Props) {
  return (
    <div
      id="mobilni-meni"
      role="dialog"
      aria-modal="true"
      aria-label="Meni"
      data-open={open}
      inert={!open}
      className="nk-menu fixed inset-0 z-40 flex flex-col justify-end overflow-y-auto bg-paper px-6 pt-24 pb-8 text-olive md:px-20 md:pb-14 nav:hidden"
    >
      <nav aria-label="Meni">
        <ul className="m-0 list-none p-0">
          {links.map((l, i) => (
            // Maska za ulazak (overflow hidden) sa mestom za repove slova (j, g),
            // negativna margina čuva razmak između redova
            <li
              key={l.label}
              className="-mb-[0.2em] overflow-hidden pb-[0.2em] text-[clamp(44px,13vw,72px)] leading-[1.12] font-light tracking-[-0.02em]"
            >
              <a
                href={l.href}
                onClick={(e) => onLink(e, l.href)}
                className="nk-menu-item block hover:text-gold-ink"
                style={{ "--i": i } as CSSProperties}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Podaci koji već postoje na sajtu (hero i kraj strane), pa dugme */}
      <div className="nk-menu-foot mt-12 flex flex-col gap-6 md:max-w-[420px]">
        <div className="flex flex-col gap-2">
          <span className="nk-label text-muted">Kruševac · Vrnjačka Banja</span>
          <a href="tel:+381654184446" className="self-start text-[17px] hover:text-gold-ink">
            065/4184 446
          </a>
          <a href="mailto:nikmargradnja037@gmail.com" className="self-start text-[17px] hover:text-gold-ink">
            nikmargradnja037@gmail.com
          </a>
        </div>
        <a
          href="/kontakt"
          onClick={(e) => onLink(e, "/kontakt")}
          className="flex h-[52px] items-center justify-center gap-2 rounded-[2px] border border-olive bg-olive text-[15px] font-medium text-paper transition-[background-color,border-color] duration-300 ease-[ease] hover:border-gold-ink hover:bg-gold-ink hover:text-paper"
        >
          Zakažite razgovor <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
