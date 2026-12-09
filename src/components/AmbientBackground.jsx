export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#080808]"
    >
      {/* Subtle cyber grid */}
      <div className="bg-cyber-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

      {/* Top-left electric purple glow */}
      <div className="absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-purple-600/20 blur-[140px]" />

      {/* Top-right neon blue glow */}
      <div className="absolute top-16 -right-36 h-[30rem] w-[30rem] rounded-full bg-cyan-500/15 blur-[140px]" />

      {/* Mid-page subtle indigo-violet aura */}
      <div className="absolute top-1/2 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[160px]" />

      {/* Bottom ambient neon blue glow */}
      <div className="absolute -bottom-44 left-1/4 h-[28rem] w-[28rem] rounded-full bg-sky-500/12 blur-[140px]" />
    </div>
  )
}
