import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../sections/Hero";
import Schedules from "../sections/Schedules";
import Live from "../sections/Live";
import Visions from "../sections/Visions";
import Leaders from "../sections/Leaders";
import Ministries from "../sections/Ministries";
import Volunteers from "../sections/Volunteers";
import Testimonies from "../sections/Testimonies";
import Offering from "../sections/Offering";
import Footer from "../sections/Footer";

/** The full one-page design. Nav links land here with a #section hash. */
export default function MainPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        // Wait a tick so the sections are laid out before scrolling.
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth" }));
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [location.hash, location.pathname]);

  return (
    <main>
      <Hero />
      <Schedules />
      <Live />
      <Visions />
      <Leaders />
      <Ministries />
      <Volunteers />
      <Testimonies />
      <Offering />
      <Footer />
    </main>
  );
}
