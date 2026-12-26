import { SITE } from "../constants/site";
import { SUNDAY_SERVICES, WEEKLY_SCHEDULE } from "../constants/schedules";

export default function Footer() {
  const weekdays = WEEKLY_SCHEDULE.filter((d) => !d.highlight);

  return (
    <footer id="footer" className="bg-[#080808] pt-[90px] text-[#bbb]">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-12 pb-[60px] md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img src="/imgs/logo-footer.png" alt="MWC logo" className="mb-5 h-[58px] w-auto" />
            <p className="mb-2.5">
              <strong className="text-white">Myanmar Worship Center</strong>
            </p>
            <p className="mb-2.5">
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ddd] no-underline hover:text-mwc-gold"
              >
                {SITE.address}
              </a>
            </p>
            <p className="mb-2.5">
              <a
                href={`mailto:${SITE.email}`}
                className="text-[#ddd] no-underline hover:text-mwc-gold"
              >
                {SITE.email}
              </a>
            </p>
            <div className="mt-[22px] flex flex-wrap gap-3">
              {[
                { label: "Facebook", href: SITE.facebookUrl },
                { label: "YouTube", href: SITE.youtubeUrl },
                { label: "Email", href: `mailto:${SITE.email}` },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#444] px-[22px] py-2.5 font-display text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-white no-underline hover:border-mwc-gold hover:text-mwc-gold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="heading mb-[18px] text-base tracking-[0.2em] text-white">
              Sundays at MWC
            </h3>
            <ul className="m-0 list-none p-0">
              {SUNDAY_SERVICES.map((s) => (
                <li key={s.name} className="mb-[11px]">
                  {s.name} — {s.time}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="heading mb-[18px] text-base tracking-[0.2em] text-white">
              Through the Week
            </h3>
            <ul className="m-0 list-none p-0">
              {weekdays.flatMap((d) =>
                d.services.map((s) => (
                  <li key={`${d.day}-${s.name}`} className="mb-[11px]">
                    {d.day} {s.name} — {s.time}
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#222] pb-[calc(24px+env(safe-area-inset-bottom,0px))] pt-6 text-center text-[0.9rem] text-[#888]">
          © 2026 Myanmar Worship Center
        </div>
      </div>
    </footer>
  );
}
