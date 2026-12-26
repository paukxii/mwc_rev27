import { Link } from "react-router-dom";
import Footer from "../sections/Footer";

/** 404. `bare` skips the footer when rendered inside a layout that has one. */
export default function NotFoundPage({ bare = false }: { bare?: boolean }) {
  return (
    <main>
      <section className="bg-mwc-black py-[160px] pt-[240px] text-center text-white">
        <div className="wrap">
          <p className="kicker text-mwc-gold-light">404</p>
          <h1 className="heading text-[clamp(2.6rem,7vw,5rem)] font-semibold">
            Page Not Found
          </h1>
          <p className="mx-auto mb-10 mt-6 max-w-[52ch] text-[1.12rem] text-[#ddd]">
            The page you're looking for isn't here — but you are still welcome here.
          </p>
          <Link to="/" className="btn btn-gold">
            Back Home
          </Link>
        </div>
      </section>
      {!bare && <Footer />}
    </main>
  );
}
