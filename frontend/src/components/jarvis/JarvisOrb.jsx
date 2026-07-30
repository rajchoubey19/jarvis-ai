export default function JarvisOrb({ status = "idle" }) {
  const statusText = {
    idle: "JARVIS Ready",
    listening: "Listening...",
    thinking: "Processing...",
    speaking: "Speaking...",
  };

  const ringAnimation = {
    idle: "animate-pulse",
    listening: "animate-ping",
    thinking: "animate-spin",
    speaking: "animate-pulse",
  };

  const coreSize = {
    idle: "h-12 w-12",
    listening: "h-16 w-16",
    thinking: "h-12 w-12",
    speaking: "h-14 w-14",
  };

  return (
    <div className="flex flex-col items-center justify-center py-6">
      <div className="relative flex h-44 w-44 items-center justify-center">
        <div
          className={`absolute h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl ${
            status === "listening" || status === "speaking"
              ? "animate-pulse"
              : ""
          }`}
        />

        <div
          className={`absolute h-36 w-36 rounded-full border border-cyan-400/40 ${ringAnimation[status]}`}
        />

        <div
          className={`absolute h-28 w-28 rounded-full border-2 border-cyan-300/60 ${
            status === "thinking" ? "animate-spin" : ""
          }`}
        />

        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-cyan-300 bg-cyan-950/70 shadow-[0_0_35px_rgba(34,211,238,0.65)]">
          <div
            className={`${coreSize[status]} rounded-full bg-cyan-300 shadow-[0_0_45px_rgba(34,211,238,1)] transition-all duration-300 ${
              status === "speaking" ? "animate-pulse" : ""
            }`}
          />
        </div>

        {status === "speaking" && (
          <>
            <div className="absolute h-32 w-32 animate-ping rounded-full border border-cyan-300/50" />
            <div className="absolute h-40 w-40 animate-ping rounded-full border border-cyan-400/30" />
          </>
        )}
      </div>

      <p className="mt-2 text-xs font-medium uppercase tracking-[0.25em] text-cyan-300">
        {statusText[status]}
      </p>
    </div>
  );
}