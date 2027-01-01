/* Geometry and colors copied from Icon_Gradient_Dark.svg and Icon_Mono_White.svg in the official brand kit. */
const SHAPE = <><path d="M40 90H92V243H270V90H322V451H270V292H92V451H40Z" /><rect x="155" y="31" width="50" height="176" /><rect x="155" y="327" width="50" height="169" /></>;

export function Mark({ className, color = true }: { className?: string; color?: boolean }) {
  return (
    <svg viewBox="30 21 302 485" className={className} fill="none" aria-hidden>
      {color && <><defs><linearGradient id="hm-g" gradientUnits="userSpaceOnUse" x1="35" x2="325"><stop stopColor="#00D4FF" /><stop offset=".5" stopColor="#8A2BE2" /><stop offset="1" stopColor="#FF007A" /></linearGradient></defs>
        <g stroke="#fff" strokeWidth={17}>{SHAPE}</g></>}
      <g stroke={color ? "url(#hm-g)" : "currentColor"} strokeWidth={13}>{SHAPE}</g>
    </svg>
  );
}
export const Watermark = () => <Mark color={false} className="watermark" />;

/** Icon, rule and lettering side by side, as on the brand board. The lettering is the official artwork, not live type. */
export function Lockup() {
  // eslint-disable-next-line @next/next/no-img-element
  return <span className="lockup"><Mark /><img src="/brand/wordmark-white.webp" width={520} height={116} alt="" /></span>;
}
