// Full-screen loop from mpp_demo_store. Muted so browsers can autoplay.
// Light scrim keeps white headings readable over the holiday footage.

export default function SocBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0f5132]" aria-hidden="true">
      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        src="/videos/mpp-demo-background.mp4"
      />
      {/* Neutral darkening only — keeps the clip’s own color. */}
      <div className="absolute inset-0 bg-black/18" />
    </div>
  )
}
