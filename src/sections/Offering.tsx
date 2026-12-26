import { useState } from "react";
import Reveal from "../components/Reveal";
import { SITE } from "../constants/site";
import { GIVE_TEXT_EN, GIVE_TEXT_MY } from "../constants/give";

/** Give — tithes & offerings by Zelle, with copy-email button. */
export default function Offering() {
  const [note, setNote] = useState("");

  async function copyEmail() {
    const done = () => setNote("Copied — paste it into Zelle to give.");
    const fail = () => setNote(`Copy this address: ${SITE.email}`);
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(SITE.email);
        done();
      } catch {
        fail();
      }
    } else {
      const ta = document.createElement("textarea");
      ta.value = SITE.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch {
        fail();
      }
      document.body.removeChild(ta);
    }
  }

  return (
    <section id="offering" className="bg-mwc-black py-[110px] text-center text-white">
      <div className="wrap">
        <Reveal>
          <p className="kicker">Tithes &amp; Offerings</p>
          <h2 className="heading text-[clamp(3rem,8vw,6rem)] font-semibold">Give</h2>
          <p className="my mx-auto mt-[26px] max-w-[66ch] text-[1.08rem] text-[#ddd]">
            {GIVE_TEXT_MY}
          </p>
          <p className="mx-auto mt-[26px] max-w-[66ch] text-[1.08rem] text-[#ddd]">{GIVE_TEXT_EN}</p>
          <div className="mx-auto mt-12 max-w-[620px] border border-[#333] px-[34px] py-[42px]">
            <p className="mb-3 font-display text-[0.8rem] font-semibold uppercase tracking-[0.3em] text-mwc-gold">
              Give by Zelle
            </p>
            <p className="mb-7 break-all text-[clamp(1.05rem,3vw,1.45rem)] font-bold">
              {SITE.email}
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <button type="button" onClick={copyEmail} className="btn btn-gold">
                Copy Email
              </button>
              <a href={`mailto:${SITE.email}`} className="btn btn-outline">
                Email the Church
              </a>
            </div>
            <p aria-live="polite" className="mb-0 mt-[18px] min-h-[1.5em] text-mwc-gold-light">
              {note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
