import { Link, useParams } from "react-router-dom";
import Reveal from "../components/Reveal";
import Footer from "../sections/Footer";
import { MinistryBody } from "../sections/Ministries";
import { MINISTRIES } from "../constants/ministries";
import { SITE } from "../constants/site";
import NotFoundPage from "./NotFoundPage";

/** Detail page for one ministry: /ministries/:slug */
export default function MinistryPage() {
  const { slug } = useParams();
  const ministry = MINISTRIES.find((m) => m.slug === slug);
  if (!ministry) return <NotFoundPage />;

  const others = MINISTRIES.filter((m) => m.slug !== ministry.slug);
  const joinMailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `I want to get involved with ${ministry.name} at MWC`,
  )}`;

  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-mwc-black p-0 text-white">
        <img
          src={ministry.image}
          alt={ministry.alt}
          className="absolute inset-0 h-full w-full object-cover [filter:grayscale(0.6)_contrast(1.05)]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45),rgba(0,0,0,0.25)_45%,rgba(0,0,0,0.85))]" />
        <div className="wrap relative z-[1] pb-16 pt-[220px]">
          <p className="kicker text-mwc-gold-light">
            <Link to="/#ministries" className="text-mwc-gold-light no-underline hover:text-white">
              Ministries
            </Link>
          </p>
          <h1 className="heading text-[clamp(3rem,9vw,6.5rem)] font-semibold">{ministry.name}</h1>
          {ministry.meeting && (
            <p className="mt-5 font-display text-[0.95rem] font-semibold uppercase tracking-[0.24em] text-[#eee]">
              {ministry.meeting} · {SITE.addressShort}
            </p>
          )}
        </div>
      </section>

      {/* About this ministry */}
      <section className="py-[90px]">
        <div className="wrap">
          <Reveal className="mx-auto flex max-w-[760px] flex-col gap-5 text-[1.12rem]">
            <MinistryBody ministry={ministry} />
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={joinMailto} className="btn btn-gold">
                Join / Get Involved
              </a>
              <Link to="/#ministries" className="btn btn-outline-dark">
                All Ministries
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other ministries */}
      <section className="bg-mwc-light py-[90px]">
        <div className="wrap">
          <Reveal>
            <p className="kicker text-center">Keep Exploring</p>
            <h2 className="heading mb-12 text-center text-[clamp(2rem,5vw,3.4rem)] font-semibold">
              Other Ministries
            </h2>
          </Reveal>
          <Reveal className="grid grid-cols-2 gap-[18px] md:grid-cols-3 lg:grid-cols-5">
            {others.map((m) => (
              <Link key={m.id} to={m.button.href} className="group block no-underline">
                <div className="relative h-[170px] overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.alt}
                    className="h-full w-full object-cover grayscale-[0.85] transition duration-[600ms] group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(0,0,0,0.72))]" />
                  <h3 className="heading absolute bottom-3.5 left-4 right-4 z-[1] text-[1.1rem] font-semibold text-white">
                    {m.name}
                  </h3>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
