import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { VISIONS } from "../constants/visions";

export default function Visions() {
  return (
    <section id="visions" className="bg-mwc-black py-[110px] text-white">
      <div className="wrap">
        <SectionHeader kicker="Visions" title="Purpose & Vision" dark />
        <Reveal className="grid grid-cols-1 border border-[#2e2e2e] md:grid-cols-2">
          {VISIONS.map((v, i) => (
            <div
              key={v.labelEn}
              className={`px-7 py-10 md:px-[46px] md:py-[52px] ${
                i > 0 ? "border-t border-[#2e2e2e] md:border-l md:border-t-0" : ""
              }`}
            >
              <p className="mb-3 font-display text-[0.82rem] font-semibold uppercase tracking-[0.3em] text-mwc-gold">
                {v.labelEn}
              </p>
              <h3 className="my text-[1.85rem] font-bold leading-[1.6] text-white">{v.titleMy}</h3>
              <ul className="my mt-[26px] list-none p-0">
                {v.points.map((point) => (
                  <li key={point} className="relative mb-5 pl-[30px] text-[1.07rem] text-[#e8e8e8]">
                    <span className="absolute left-0 top-[0.8em] h-[2px] w-4 bg-mwc-gold" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
