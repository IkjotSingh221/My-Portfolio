export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Faint radial teal glow, top-left */}
      <div
        className="absolute -left-1/4 -top-1/4 h-[60vw] w-[60vw] max-h-[700px] max-w-[700px] rounded-full opacity-[0.10]"
        style={{
          background:
            "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
        }}
      />

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--color-border) 80%, transparent) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Fade grid out toward the bottom so it doesn't compete with content */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, var(--color-background) 92%)",
        }}
      />
    </div>
  );
}
