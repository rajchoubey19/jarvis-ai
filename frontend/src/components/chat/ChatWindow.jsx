import { useEffect, useRef } from "react";
import Message from "./Message";

export default function ChatWindow({ messages, isTyping }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-lg">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">
          Conversation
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
            <div className="rounded-2xl bg-zinc-800 px-5 py-3 text-sm text-zinc-300">
              JARVIS is typing...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}