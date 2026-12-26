import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { SITE } from "../constants/site";
import { WEEKLY_SCHEDULE } from "../constants/schedules";

export default function Schedules() {
  return (
    <section id="schedules" className="pb-[110px] pt-0">
      <div className="wrap">
        <SectionHeader
          kicker="Join Us"
          title="Weekly Schedules"
          sub={`Every week at ${SITE.address}. Sunday services are also streamed live.`}
        />
        <Reveal className="grid grid-cols-1 border-t-[3px] border-mwc-black md:grid-cols-3">
          {WEEKLY_SCHEDULE.map((day, i) => (
            <div
              key={day.day}
              className={
                day.highlight
                  ? "mt-5 bg-mwc-black px-[26px] py-9 text-white md:mt-0 md:px-[34px] md:pb-[42px] md:pt-[42px]"
                  : `border-t border-mwc-line py-9 md:border-l md:border-t-0 md:px-[34px] md:pb-2.5 md:pt-[42px] ${
                      i === 0 ? "border-t-0 md:border-l-0 md:pl-0" : ""
                    }`
              }
            >
              <h3
                className={`heading text-[2.3rem] font-semibold ${
                  day.highlight ? "text-mwc-gold-light" : ""
                }`}
              >
                {day.day}
              </h3>
              <ul className="mt-[22px] list-none p-0">
                {day.services.map((s) => (
                  <li
                    key={s.name}
                    className={`border-t py-4 ${day.highlight ? "border-[#2e2e2e]" : "border-mwc-line"}`}
                  >
                    <span className="block font-display text-[1.05rem] font-semibold uppercase tracking-[0.07em]">
                      {s.name}
                      {s.live && <span className="live-badge">LIVE</span>}
                    </span>
                    <span className={day.highlight ? "text-[#bbb]" : "text-mwc-gray"}>{s.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
        <p className="mx-auto mt-9 max-w-[64ch] text-center text-mwc-gray">
          Sunday School meets during the Sunday morning services — bring the whole family.
        </p>
      </div>
    </section>
  );
}
