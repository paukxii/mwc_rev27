import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { LEADERS } from "../constants/leaders";

/** "Ministers" section — each card links to that leader's page. */
export default function Leaders() {
  return (
    <section id="ministers" className="py-[110px]">
      <div className="wrap">
        <SectionHeader kicker="Meet the Team" title="Our Leaders" />
        <Reveal className="grid grid-cols-2 gap-[18px] md:grid-cols-3 lg:grid-cols-5 lg:gap-[26px]">
          {LEADERS.map((leader) => (
            <Link
              key={leader.slug}
              to={`/leaders/${leader.slug}`}
              className="group block text-center no-underline"
            >
              <div className="aspect-[4/5] overflow-hidden bg-mwc-light">
                <img
                  src={leader.image}
                  alt={leader.alt}
                  className="h-full w-full object-cover grayscale transition duration-[600ms] group-hover:scale-[1.04] group-hover:grayscale-0"
                />
              </div>
              <h3 className="heading mt-5 text-[1.12rem] font-semibold text-mwc-black">
                {leader.name}
              </h3>
              <p className="mt-[5px] font-display text-[0.8rem] font-semibold uppercase tracking-[0.22em] text-mwc-gold-dark">
                {leader.position}
              </p>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
