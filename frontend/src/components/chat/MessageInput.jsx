import { useState } from "react";
import { Mic, Send } from "lucide-react";

export default function MessageInput({ onSend }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    onSend(trimmedText);
    setText("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-end gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-3">
      <button
        type="button"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-zinc-300 transition hover:bg-zinc-700 hover:text-white"
        aria-label="Use microphone"
      >
        <Mic size={18} />
      </button>

      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask Jarvis anything..."
        rows={1}
        className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-zinc-500"
      />

      <button
        type="button"
        onClick={handleSend}
        disabled={!text.trim()}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Send message"
      >
        <Send size={18} />
      </button>
    </div>
  );
}