/**
 * Slow-drifting colour fields that sit behind the whole page.
 * Purely decorative: no layout, no interaction.
 */
export default function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#faf7f2]" />
      <div
        className="orb h-[38rem] w-[38rem] -left-40 -top-56 opacity-50"
        style={{ background: "radial-gradient(circle, rgba(247,222,214,.95), rgba(247,222,214,0) 70%)" }}
      />
      <div
        className="orb h-[32rem] w-[32rem] right-[-10rem] top-[22rem] opacity-40"
        style={{
          background: "radial-gradient(circle, rgba(23,104,124,.35), rgba(23,104,124,0) 70%)",
          animationDelay: "-8s",
        }}
      />
      <div
        className="orb h-[26rem] w-[26rem] left-[18%] bottom-[-8rem] opacity-40"
        style={{
          background: "radial-gradient(circle, rgba(232,89,63,.28), rgba(232,89,63,0) 70%)",
          animationDelay: "-15s",
        }}
      />
    </div>
  );
}
