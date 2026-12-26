import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { handleSectionClick } from "./sectionNav";
import { NAV_LINKS, SITE } from "../constants/site";
import MobileMenu from "./MobileMenu";

/** Fixed header: black Sunday-times utility bar + white uppercase nav. */
export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="fixed inset-x-0 top-0 z-[60] bg-white">
      <div className="bg-mwc-black font-display text-[0.68rem] uppercase tracking-[0.07em] text-[#ddd] sm:text-[0.8rem] sm:tracking-[0.14em]">
        <div className="wrap flex flex-wrap justify-center gap-x-3.5 gap-y-0.5 py-1.5 text-center sm:justify-between sm:py-[7px] sm:text-left">
          <span>
            <span className="text-mwc-gold">Sundays</span> Bible Study 10 AM · Main 11 AM ·
            English 11 AM
          </span>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-0.5 text-[#ddd] no-underline hover:text-mwc-gold"
          >
            {SITE.addressShort}
          </a>
        </div>
      </div>

      <div className="relative border-b border-mwc-line">
        <div className="wrap flex min-h-[76px] items-center gap-[18px]">
          <Link
            to="/#hero"
            onClick={(e) => handleSectionClick(e, "#hero", pathname)}
            aria-label="Myanmar Worship Center — home"
            className="flex min-h-[48px] flex-none items-center gap-[13px] text-mwc-black no-underline"
          >
            <img src="/imgs/logo.png" alt="MWC logo" className="h-11 w-auto invert sm:h-[52px]" />
            <span className="font-display text-[0.9rem] font-bold uppercase leading-[1.15] tracking-[0.06em] min-[1521px]:text-[1.02rem] xl:max-[1520px]:hidden">
              Myanmar Worship Center
              <small className="block text-[0.68rem] font-medium tracking-[0.3em] text-mwc-gold">
                {SITE.cityLine}
              </small>
            </span>
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen((v) => !v)}
            className="ml-auto min-h-[48px] min-w-[48px] rounded-full border-2 border-mwc-black bg-transparent text-[1.2rem] text-mwc-black xl:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav aria-label="Main" className="ml-auto hidden items-center gap-0.5 xl:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={`/${link.href}`}
                onClick={(e) => handleSectionClick(e, link.href, pathname)}
                className="whitespace-nowrap px-1.5 py-3 font-display text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-mwc-black no-underline hover:text-mwc-gold min-[1521px]:px-2 min-[1521px]:text-[0.84rem] min-[1521px]:tracking-[0.1em]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/#offering"
              onClick={(e) => handleSectionClick(e, "#offering", pathname)}
              className="ml-2.5 whitespace-nowrap rounded-full bg-mwc-gold px-5 py-[11px] font-display text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-white no-underline hover:bg-mwc-gold-dark min-[1521px]:px-6 min-[1521px]:text-[0.84rem]"
            >
              Give
            </Link>
          </nav>
        </div>

        <MobileMenu open={menuOpen} onNavigate={() => setMenuOpen(false)} />
      </div>
    </header>
  );
}
