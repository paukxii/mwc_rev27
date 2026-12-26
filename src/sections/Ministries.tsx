import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { MINISTRIES, MINISTRIES_MOTTO, type Ministry } from "../constants/ministries";

/** Verse / motto / goals block shared by the home cards and ministry pages. */
export function MinistryBody({ ministry }: { ministry: Ministry }) {
  return (
    <>
      {ministry.verse && (
        <blockquote className="m-0 text-[1.03rem] italic">{ministry.verse}</blockquote>
      )}
      {ministry.verseRef && (
        <cite className="font-display text-[0.8rem] font-semibold not-italic uppercase tracking-[0.18em] text-mwc-gold-dark">
          {ministry.verseRef}
        </cite>
      )}
      {ministry.shout && (
        <p className="m-0 font-display text-base font-semibold uppercase tracking-[0.14em] text-mwc-black">
          {ministry.shout}
        </p>
      )}
      {ministry.note?.map((p) => (
        <p key={p} className="m-0 text-mwc-gray">
          {p}
        </p>
      ))}
      {ministry.goals && (
        <ol className="mb-0 mt-0.5 list-decimal pl-[22px] font-semibold">
          {ministry.goals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ol>
      )}
    </>
  );
}

export default function Ministries() {
  return (
    <section id="ministries" className="bg-mwc-light py-[110px]">
      <div className="wrap">
        <SectionHeader kicker="Get Involved" title="Ministries" />
        <Reveal>
          <p className="mx-auto -mt-6 mb-14 max-w-[44ch] text-center text-[clamp(1.35rem,2.8vw,1.9rem)] font-semibold leading-[1.5]">
            {MINISTRIES_MOTTO}
          </p>
        </Reveal>
        <Reveal className="grid grid-cols-1 gap-[26px] md:grid-cols-2 lg:grid-cols-3">
          {MINISTRIES.map((ministry) => (
            <article key={ministry.id} className="group flex flex-col bg-white">
              <Link
                to={ministry.button.href}
                className="relative block h-[250px] overflow-hidden no-underline"
                aria-label={`${ministry.name} — learn more`}
              >
                <img
                  src={ministry.image}
                  alt={ministry.alt}
                  className="h-full w-full object-cover grayscale-[0.85] transition duration-[600ms] group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.72))]" />
                <h3 className="heading absolute bottom-[18px] left-6 right-6 z-[1] text-[1.65rem] font-semibold text-white">
                  {ministry.name}
                </h3>
              </Link>
              <div className="flex flex-1 flex-col gap-3 px-6 pb-[30px] pt-[26px]">
                <MinistryBody ministry={ministry} />
                <Link
                  to={ministry.button.href}
                  className="mt-auto pt-2 font-display text-[0.82rem] font-semibold uppercase tracking-[0.2em] text-mwc-gold-dark no-underline hover:text-mwc-gold"
                >
                  {ministry.button.label} →
                </Link>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
