import { Link, NavLink, Outlet } from "react-router-dom";
import Footer from "../sections/Footer";
import { LEADERS } from "../constants/leaders";

/**
 * Leaders layout: page hero, the nested index/detail view, and a sticky
 * bottom thumbnail tab bar (round photos, gold ring on the selected leader).
 */
export default function LeadersPage() {
  return (
    <main>
      <section className="bg-mwc-black pb-16 pt-[210px] text-center text-white">
        <div className="wrap">
          <p className="kicker text-mwc-gold-light">Meet the Team</p>
          <h1 className="heading text-[clamp(3rem,9vw,6.5rem)] font-semibold">Our Leaders</h1>
        </div>
      </section>

      <Outlet />

      {/* Sticky thumbnail tab bar */}
      <nav
        aria-label="Leaders"
        className="sticky bottom-0 z-40 border-t border-mwc-line bg-white/95 backdrop-blur"
      >
        <div className="wrap flex items-start justify-center gap-4 overflow-x-auto py-3 sm:gap-8">
          {LEADERS.map((leader) => (
            <NavLink
              key={leader.slug}
              to={`/leaders/${leader.slug}`}
              className="group flex w-[72px] flex-none flex-col items-center gap-1.5 text-center no-underline sm:w-[92px]"
            >
              {({ isActive }) => (
                <>
                  <img
                    src={leader.image}
                    alt={leader.alt}
                    className={`h-14 w-14 rounded-full object-cover transition sm:h-16 sm:w-16 ${
                      isActive
                        ? "ring-[3px] ring-mwc-gold ring-offset-2"
                        : "grayscale group-hover:grayscale-0"
                    }`}
                  />
                  <span
                    className={`font-display text-[0.62rem] font-semibold uppercase leading-tight tracking-[0.08em] ${
                      isActive ? "text-mwc-gold-dark" : "text-mwc-gray group-hover:text-mwc-black"
                    }`}
                  >
                    {leader.name.replace("Rev. ", "")}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      <Footer />
    </main>
  );
}

/** /leaders index — grid of leader cards. */
export function LeadersIndex() {
  return (
    <section className="py-[80px]">
      <div className="wrap grid grid-cols-2 gap-[18px] md:grid-cols-3 lg:grid-cols-5 lg:gap-[26px]">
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
            <h2 className="heading mt-5 text-[1.12rem] font-semibold text-mwc-black">
              {leader.name}
            </h2>
            <p className="mt-[5px] font-display text-[0.8rem] font-semibold uppercase tracking-[0.22em] text-mwc-gold-dark">
              {leader.position}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
