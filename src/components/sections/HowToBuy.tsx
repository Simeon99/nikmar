"use client";

import { useInView } from "@/lib/useInView";

/**
 * Sekcija 2: „Kako se kupuje stan kod nas“ (nema dizajn, DECISIONS.md).
 * Tekst koraka opisuje samo ono što sajt već pokazuje; uslovi ugovora i
 * primopredaje nisu poznati, pa stoje kao vidljiv [PODATAK: ...] (HANDOFF tačka 0.2).
 */
const STEPS = [
  {
    title: "Razgovor",
    text: "Upoznate vlasnika i pogledate osnove. Na svako pitanje odgovaramo pre bilo kakve odluke.",
  },
  {
    title: "Izbor stana",
    text: "Birate zgradu, sprat i stan. Za svaki stan vidite strukturu, kvadraturu i orijentaciju.",
  },
  { title: "Ugovor", text: "[PODATAK: ugovor, kapara i način plaćanja]" },
  {
    title: "Praćenje gradnje",
    text: "Stanje radova objavljujemo na sajtu, fazu po fazu, od konstrukcije do useljenja.",
  },
  { title: "Useljenje", text: "[PODATAK: primopredaja stana i ključeva]" },
];

const ENTER = "cubic-bezier(0.16,1,0.3,1)";
const MASK = "cubic-bezier(0.65,0,0.35,1)";

export default function HowToBuy() {
  const [headRef, headIn] = useInView<HTMLDivElement>(0.35);
  const [stepsRef, stepsIn] = useInView<HTMLOListElement>(0.2);

  const rise = (on: boolean, delay: number) => ({
    opacity: on ? 1 : 0,
    transform: on ? "translateY(0)" : "translateY(24px)",
    transition: `opacity .8s ease ${delay}s, transform .8s ${ENTER} ${delay}s`,
  });

  return (
    <section
      id="kupovina"
      aria-labelledby="kupovina-naslov"
      className="bg-paper px-6 pt-24 pb-24 md:px-20 md:pt-40 md:pb-40"
    >
      <div ref={headRef} className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <span className="nk-label block text-muted">Kupovina</span>
          <h2
            id="kupovina-naslov"
            className="mt-6 mb-0 text-[clamp(40px,5vw,80px)] leading-[1.05] font-extralight tracking-[-0.02em]"
          >
            {/* Maska sa mestom za repove slova (p, j) */}
            <span className="-mb-[0.2em] block overflow-hidden pb-[0.2em]">
              <span
                className="block motion-reduce:!transform-none"
                style={{
                  transform: headIn ? "translateY(0)" : "translateY(105%)",
                  transition: `transform .9s ${ENTER}`,
                }}
              >
                Kako se kupuje stan <span className="font-semibold">kod nas.</span>
              </span>
            </span>
          </h2>
        </div>
        <p
          className="m-0 max-w-[36ch] text-[20px] leading-[1.5] text-olive/80 motion-reduce:!transform-none md:col-span-4 md:col-start-9"
          style={rise(headIn, 0.2)}
        >
          Pet koraka od prvog razgovora do ključeva. Na svakom koraku znate s kim razgovarate.
        </p>
      </div>

      <ol
        ref={stepsRef}
        className="relative m-0 mt-16 flex list-none flex-col gap-12 p-0 pl-10 md:mt-28 md:grid md:grid-cols-5 md:gap-6 md:pl-0"
      >
        {/* Linija koraka: mobilni uspravno, desktop vodoravno kroz tačke */}
        <span
          aria-hidden="true"
          className="absolute top-[6px] bottom-2 left-[5px] w-px origin-top bg-gold md:top-[5px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto md:origin-left motion-reduce:!transform-none"
          style={{
            // scale(0) radi za obe orijentacije (linija je debela 1 px)
            transform: stepsIn ? "scale(1)" : "scale(0)",
            transition: `transform 1.4s ${MASK}`,
          }}
        />
        {STEPS.map((s, i) => {
          const missing = s.text.startsWith("[PODATAK");
          return (
            <li
              key={s.title}
              className="relative motion-reduce:!transform-none"
              style={rise(stepsIn, 0.25 + i * 0.12)}
            >
              <span
                aria-hidden="true"
                className="absolute top-[1px] -left-10 block h-[11px] w-[11px] rounded-full border border-gold-ink bg-paper md:static"
              />
              <span className="block text-[56px] leading-none font-extralight tracking-[-0.03em] md:mt-8 md:text-[72px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 mb-0 text-[22px] leading-[1.2] font-semibold">{s.title}</h3>
              <p
                className={`mt-3 mb-0 max-w-[30ch] text-[16px] leading-[1.6] ${
                  missing ? "text-muted" : "text-olive/80"
                }`}
              >
                {s.text}
              </p>
            </li>
          );
        })}
      </ol>

      <div className="mt-16 flex flex-col gap-4 md:mt-24 md:flex-row md:items-center md:gap-10">
        <a
          href="/kontakt"
          className="flex h-[52px] items-center justify-center rounded-[2px] border border-olive bg-olive px-7 text-[15px] font-medium text-paper transition-[background-color,border-color] duration-300 ease-[ease] hover:border-gold-ink hover:bg-gold-ink hover:text-paper md:self-start"
        >
          Zakažite razgovor
        </a>
        <a href="#stanovi" className="nk-ul self-center text-[15px] font-medium md:self-auto">
          Pogledajte slobodne stanove →
        </a>
      </div>
    </section>
  );
}
