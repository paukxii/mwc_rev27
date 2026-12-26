import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeader from "../components/SectionHeader";
import { TESTIMONIES } from "../constants/testimonies";

const AUTO_MS = 6000;

export default function Testimonies() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = TESTIMONIES.length;

  const go = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count],
  );
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  // Auto-advance, paused on hover / touch / focus
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, AUTO_MS);
    return () => clearInterval(id);
  }, [next, paused]);

  return (
    <section id="testimonies" className="bg-mwc-light py-[110px]">
      <div className="wrap">
        <SectionHeader kicker="Stories of Faith" title="Testimonies" />

        <div
          className="relative mx-auto max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(e) => {
            setPaused(true);
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current !== null) {
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (dx < -40) next();
              if (dx > 40) prev();
              touchX.current = null;
            }
            setPaused(false);
          }}
        >
          {/* Slide track */}
          <div className="overflow-hidden">
            <div
              className="flex items-start transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {TESTIMONIES.map((t) => (
                <article
                  key={t.name}
                  className="w-full shrink-0 px-1 sm:px-8"
                  aria-hidden={TESTIMONIES[index].name !== t.name}
                >
                  <div className="border-t-[3px] border-mwc-black bg-white px-[34px] py-[38px]">
                    <img
                      src={t.img}
                      alt={t.alt}
                      className="mx-auto mb-[22px] h-24 w-24 rounded-full object-cover grayscale-[0.6]"
                    />
                    {t.paragraphs.map((p, i) => (
                      <p
                        key={i}
                        className={`mb-[15px] text-base text-[#333] ${p.myanmar ? "my" : ""}`}
                      >
                        {p.text}
                      </p>
                    ))}
                    <div className="mt-5 border-t border-mwc-line pt-4 text-center">
                      <b className="font-display text-[0.98rem] uppercase tracking-[0.06em]">
                        {t.name}
                      </b>
                      <span className="mt-[3px] block text-[0.86rem] italic text-mwc-gray">
                        {t.note}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Prev / Next arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimony"
            className="absolute -left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-mwc-black text-xl text-white transition hover:bg-mwc-gold hover:text-mwc-black sm:-left-14"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimony"
            className="absolute -right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-mwc-black text-xl text-white transition hover:bg-mwc-gold hover:text-mwc-black sm:-right-14"
          >
            ›
          </button>
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {TESTIMONIES.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to testimony ${i + 1}: ${t.name}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-8 bg-mwc-gold" : "w-2.5 bg-mwc-black/25 hover:bg-mwc-black/50"
              }`}
            />
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-mwc-gray">
          {index + 1} / {count}
        </p>
      </div>
    </section>
  );
}
