import { Link, useLocation } from "react-router-dom";
import { handleSectionClick } from "./sectionNav";
import { NAV_LINKS } from "../constants/site";

/** Dropdown menu shown under the navbar on small screens. */
export default function MobileMenu({
  open,
  onNavigate,
}: {
  open: boolean;
  onNavigate: () => void;
}) {
  const { pathname } = useLocation();
  if (!open) return null;
  return (
    <nav
      id="navLinks"
      aria-label="Main"
      className="absolute inset-x-0 top-full flex flex-col items-stretch border-b border-mwc-line bg-white px-[4%] pb-6 pt-3.5 shadow-[0_24px_40px_rgba(0,0,0,0.16)] xl:hidden"
    >
      {NAV_LINKS.map((link, i) => (
        <Link
          key={link.href}
          to={`/${link.href}`}
          onClick={(e) => {
            handleSectionClick(e, link.href, pathname);
            onNavigate();
          }}
          className={`px-2.5 py-3.5 font-display text-base font-semibold uppercase tracking-[0.1em] text-mwc-black no-underline hover:text-mwc-gold ${
            i > 0 ? "border-t border-mwc-line" : ""
          }`}
        >
          {link.label}
        </Link>
      ))}
      <Link
        to="/#offering"
        onClick={(e) => {
          handleSectionClick(e, "#offering", pathname);
          onNavigate();
        }}
        className="mt-3.5 rounded-full bg-mwc-gold px-6 py-3 text-center font-display text-base font-semibold uppercase tracking-[0.2em] text-white no-underline hover:bg-mwc-gold-dark"
      >
        Give
      </Link>
    </nav>
  );
}
