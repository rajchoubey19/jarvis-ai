   import { useState } from "react";
import { Copy, Check } from "lucide-react";
   export default function Message({ sender, text, createdAt }) {
  const isJarvis = sender === "jarvis";

     const [copied, setCopied] = useState(false);

const copyMessage = async () => {
  await navigator.clipboard.writeText(text);

  setCopied(true);

  setTimeout(() => {
    setCopied(false);
  }, 2000);
};

  const formattedTime = new Date(createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

 <p
  className={`mt-2 flex items-center justify-end gap-1 text-[11px] ${
    isJarvis ? "text-zinc-500" : "text-blue-200/80"
  }`}
>
  <span>{formattedTime}</span>
</p>

  return (
    <div className={`flex ${isJarvis ? "justify-start" : "justify-end"}`}>
      <div
        className={`group relative max-w-xl rounded-2xl px-5 py-3 transition-all duration-300 hover:scale-[1.01] ${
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