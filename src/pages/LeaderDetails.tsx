import { Link, useParams } from "react-router-dom";
import Reveal from "../components/Reveal";
import { LEADERS } from "../constants/leaders";
import NotFoundPage from "./NotFoundPage";

/** One leader: /leaders/:leaderId — photo, name, position (+ optional bio/verse/Facebook). */
export default function LeaderDetails() {
  const { leaderId } = useParams();
  const leader = LEADERS.find((l) => l.slug === leaderId);
  if (!leader) return <NotFoundPage bare />;

  return (
    <section className="py-[80px]">
      <div className="wrap">
        <Reveal className="mx-auto grid max-w-[960px] grid-cols-1 items-center gap-12 md:grid-cols-[minmax(0,420px)_1fr]">
          <div className="overflow-hidden bg-mwc-light">
            <img
              src={leader.image}
              alt={leader.alt}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div>
            <p className="kicker">{leader.position}</p>
            <h2 className="heading text-[clamp(2.4rem,6vw,4.2rem)] font-semibold">{leader.name}</h2>

            {leader.bio && (
              <div className="mt-6 text-[1.12rem] text-mwc-gray">
               {leader.bio.split("\n").map((line, i) => (
               <p key={i} className={line ? "" : "h-4"}>{line}</p>
              ))}
              </div>
            )}

            {leader.favoriteVerse && (
              <blockquote className="mb-0 mt-8 border-l-[3px] border-mwc-gold pl-6 text-[1.15rem] italic">
                {leader.favoriteVerse.split("\n").map((line, i) =>
                  line.startsWith("#") ? (
                  <p key={i} className="font-bold uppercase not-italic">{line.slice(1)}</p>
                  ) : (
                 <p key={i}>{line}</p>
                 )
                )}
              </blockquote>
          )}

            <div className="mt-10 flex flex-wrap gap-4">
              {leader.fbLink && (
                <a
                  href={leader.fbLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Facebook
                </a>
              )}
              <Link to="/#ministers" className="btn btn-outline-dark">
                All Leaders
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
