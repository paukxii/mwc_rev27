import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { SITE } from "../constants/site";
import { VOLUNTEER_PHOTOS } from "../constants/volunteers";

export default function Volunteers() {
  return (
    <>
      {/* Serve band */}
      <section
        aria-label="Serve with us"
        className="relative flex min-h-[62vh] items-center justify-center overflow-hidden p-0 text-center text-white"
      >
        <img
          src="/imgs/serve-band.jpg"
          alt="MWC worship volunteers singing together"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(10,20,35,0.55)]" />
        <Reveal className="relative z-[1] px-[4%] py-[100px]">
          <p className="kicker text-mwc-gold-light">Volunteering</p>
          <h2 className="heading text-[clamp(2.6rem,7vw,5.2rem)] font-semibold">
            Find Your Place.
            <br />
            Serve With Us.
          </h2>
          <p className="mx-auto mb-[34px] mt-5 max-w-[60ch] text-[clamp(1.05rem,2.2vw,1.35rem)] text-[#f0f0f0]">
            MWC runs on the hands and hearts of its volunteers — worship, children, hospitality,
            media, and more.
          </p>
          <a href={SITE.volunteerMailto} className="btn btn-outline">
            Start Serving
          </a>
        </Reveal>
      </section>

      <section id="volunteers" className="py-[110px]">
        <div className="wrap">
          <SectionHeader
            kicker="Serve With Us"
            title="Volunteers"
            sub="The people who make Sundays happen."
          />
          <Reveal className="grid grid-cols-3 gap-1.5 md:grid-cols-4 lg:grid-cols-6">
            {VOLUNTEER_PHOTOS.map((photo) => (
              <img
                key={photo.img}
                src={photo.img}
                alt={photo.alt}
                className="aspect-square w-full object-cover grayscale transition duration-300 hover:grayscale-0"
              />
            ))}
          </Reveal>
          <Reveal className="mt-[54px] text-center">
            <p className="mx-auto mb-7 max-w-[62ch] text-[1.18rem] text-mwc-gray">
              <b className="text-mwc-black">Want to serve?</b> We would love to help you find your
              place. Reach out and tell us where your heart is — we will take it from there.
            </p>
            <a href={SITE.volunteerMailto} className="btn btn-outline-dark">
              Email Us to Volunteer
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
