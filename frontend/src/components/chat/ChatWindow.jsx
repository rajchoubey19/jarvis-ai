import { useEffect, useRef } from "react";
import Message from "./Message";

export default function ChatWindow({
  messages,
  isTyping,
  orb,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  return (
<div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-xl p-6 shadow-lg">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
  <div className="opacity-20">
    {orb}
  </div>
</div>
      
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">
          JARVIS Conversation
        </h2>

        <p className="text-sm text-zinc-400">
          Your conversation with JARVIS
        </p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-2">
        {messages.map((message) => (
          <Message
            key={message.id}
            sender={message.sender}
            text={message.text}
            createdAt={message.createdAt}
          />
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="flex justify-start">
  <div className="flex items-center gap-2 rounded-2xl bg-zinc-800 px-5 py-3">
    <span className="text-sm text-zinc-300">
      JARVIS is thinking
    </span>

    <div className="flex gap-1">
      <span className="h-2 w-2 animate-bounce rounded-full bg-blue-400"></span>
      <span
        className="h-2 w-2 animate-bounce rounded-full bg-blue-400"
        style={{ animationDelay: "0.15s" }}
      ></span>
      <span
        className="h-2 w-2 animate-bounce rounded-full bg-blue-400"
        style={{ animationDelay: "0.3s" }}
      ></span>
    </div>
  </div>
</div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}