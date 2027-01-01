/* The official outlined H, traced from the approved design file. */
const H = "M40 90H92V243H270V90H322V451H270V292H92V451H40Z";
const BARS = "M155 31H205V207H155ZM155 327H205V496H155Z";

export function Mark({ className, color = true, title }: { className?: string; color?: boolean; title?: string }) {
  return (
    <svg viewBox="28 18 306 491" className={className} fill="none" strokeWidth={17} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {color && (
        <defs>
          <linearGradient id="hm-h" gradientUnits="userSpaceOnUse" x1="31.5" x2="330.5"><stop stopColor="#00D4FF" /><stop offset=".5" stopColor="#8A2CE2" /><stop offset="1" stopColor="#FF007A" /></linearGradient>
          <linearGradient id="hm-b" gradientUnits="userSpaceOnUse" x1="146.5" x2="213.5"><stop stopColor="#6A52E9" /><stop offset="1" stopColor="#A521CA" /></linearGradient>
        </defs>
      )}
      <path d={H} stroke={color ? "url(#hm-h)" : "currentColor"} />
      <path d={BARS} stroke={color ? "url(#hm-b)" : "currentColor"} />
    </svg>
  );
}
export const Watermark = () => <Mark color={false} className="watermark" />;
