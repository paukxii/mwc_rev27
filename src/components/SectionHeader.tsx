import Reveal from "./Reveal";

export default function SectionHeader({
  kicker,
  title,
  sub,
  dark = false,
}: {
  kicker: string;
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="mx-auto mb-[60px] max-w-[820px] text-center">
      <p className="kicker">{kicker}</p>
      <h2 className="heading text-[clamp(2.6rem,6vw,4.6rem)] font-semibold">{title}</h2>
      {sub && (
        <p className={`mt-[18px] text-[1.12rem] ${dark ? "text-[#c9c9c9]" : "text-mwc-gray"}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}
