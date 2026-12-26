import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { SITE } from "../constants/site";

/** Church Online — embedded YouTube live/recent stream. */
export default function Live() {
  return (
    <section id="event" className="bg-mwc-black py-[110px] text-white">
      <div className="wrap">
        <SectionHeader
          kicker="Watch Online"
          title="Church Online"
          sub="Join our Sunday services live, or catch up on recent messages from Myanmar Worship Center — wherever you are."
          dark
        />
        <Reveal className="mx-auto aspect-video max-w-[980px] bg-black">
          <iframe
            src={SITE.streamEmbedUrl}
            title="Myanmar Worship Center — live and recent streams"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="block h-full w-full border-0"
          />
        </Reveal>
        <p className="mt-10 text-center">
          <a
            href={SITE.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            ▶ MWC on YouTube
          </a>
        </p>
      </div>
    </section>
  );
}
