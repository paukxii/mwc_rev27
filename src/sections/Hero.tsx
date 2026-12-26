import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { SITE } from "../constants/site";
import { SUNDAY_SERVICES } from "../constants/schedules";

export default function Hero() {
  return (
    <>
      <section
        id="hero"
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-mwc-black p-0 text-center text-white"
      >
        <img
          src="/imgs/hero-worship.jpg"
          alt="Worship team leading praise at Myanmar Worship Center"
          className="absolute inset-0 h-full w-full object-cover object-[center_32%] [filter:grayscale(1)_contrast(1.06)]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55),rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.78))]" />
        <div className="relative z-[1] max-w-[1080px] px-[4%] pb-[110px] pt-[190px]">
          <p className="kicker text-mwc-gold-light">Myanmar Worship Center</p>
          <h1 className="heading text-[clamp(3.4rem,11vw,8.5rem)] font-semibold">
            You Are
            <br />
            Welcome Here
          </h1>
          <p className="mx-auto mt-[26px] max-w-[62ch] text-[clamp(1.08rem,2.2vw,1.35rem)] text-[#eee]">
            A church family in Sapulpa, Oklahoma, worshiping God together in Burmese and English.
            Whoever you are and wherever you come from — there is a place for you here.
          </p>
          <div className="mt-[42px] flex flex-wrap justify-center gap-4">
            <Link to="/#schedules" className="btn btn-gold">
              Join Us Sunday
            </Link>
            <Link to="/#event" className="btn btn-outline">
              ▶ Watch Online
            </Link>
          </div>
          <p className="mt-[34px] font-display text-[0.85rem] uppercase tracking-[0.24em] text-[#ddd]">
            {SITE.address.replace(", ", " · ")}
          </p>
        </div>
      </section>

      {/* Sunday times strip */}
      <div aria-label="Sunday service times" className="bg-mwc-black text-white">
        <div className="wrap grid grid-cols-1 items-stretch sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_1fr]">
          <div className="flex items-center py-4 sm:col-span-2 sm:pb-1 lg:col-span-1 lg:py-[30px] lg:pr-[26px]">
            <div className="font-display text-[1.7rem] font-semibold uppercase leading-none">
              Sundays
              <small className="mt-[7px] block text-[0.72rem] tracking-[0.3em] text-mwc-gold">
                At MWC + Live Online
              </small>
            </div>
          </div>
          {SUNDAY_SERVICES.map((s) => (
            <div
              key={s.name}
              className="border-t border-[#2b2b2b] py-4 sm:border-t-0 sm:py-6 sm:pr-2.5 lg:border-l lg:px-[26px] lg:py-[30px]"
            >
              <span className="font-display text-base font-semibold uppercase tracking-[0.08em]">
                {s.name}
                {s.live && <span className="live-badge">LIVE</span>}
              </span>
              <br />
              <span className="text-[0.98rem] text-[#bbb]">{s.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mission statement */}
      <section className="py-[120px] text-center">
        <div className="wrap">
          <Reveal>
            <div className="mx-auto mb-9 h-[3px] w-16 bg-mwc-gold" />
            <h2 className="mx-auto max-w-[22ch] text-[clamp(2rem,4.6vw,3.6rem)] font-medium leading-[1.22]">
              Proclaiming the Gospel, <b className="font-bold">equipping the saints,</b> raising up
              leaders, planting living churches.
            </h2>
            <p className="mx-auto mt-7 max-w-[70ch] text-[1.15rem] text-mwc-gray">
              That is the heartbeat of Myanmar Worship Center — a people overwhelmed by God's love,
              passionate about worship, and on mission to see His kingdom grow in Sapulpa, Tulsa,
              and beyond.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
