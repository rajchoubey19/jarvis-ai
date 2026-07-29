export default function Message({ sender, text, createdAt }) {
  const isJarvis = sender === "jarvis";

  const formattedTime = new Date(createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`flex ${isJarvis ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-xl rounded-2xl px-5 py-3 ${
          isJarvis
            ? "bg-zinc-800 text-white"
            : "bg-blue-600 text-white"
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{text}</p>

        <p
          className={`mt-1 text-right text-[10px] ${
            isJarvis ? "text-zinc-400" : "text-blue-200"
          }`}
        >
          {formattedTime}
        </p>
      </div>
    </div>
  );
}