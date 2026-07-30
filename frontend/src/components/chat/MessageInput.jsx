import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import VoiceButton from "./VoiceButton";
import useSpeechRecognition from "../../hooks/useSpeechRecognition";

export default function MessageInput({
  onSend,
  onListeningChange,
  disabled = false,
}) {
  const [text, setText] = useState("");
  const [isVoiceMessage, setIsVoiceMessage] = useState(false);

  const {
    isListening,
    transcript,
    error,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setText(transcript);
      setIsVoiceMessage(true);
    }
  }, [transcript]);

  useEffect(() => {
  onListeningChange?.(isListening);
}, [isListening, onListeningChange]);

  const handleTextChange = (event) => {
    setText(event.target.value);

    // Normal typing karne par voice reply band rahega
    if (!isListening) {
      setIsVoiceMessage(false);
    }
  };

  const handleVoiceStart = () => {
    setIsVoiceMessage(true);
    startListening();
  };

  const handleSend = () => {
    const trimmedText = text.trim();

    if (!trimmedText || disabled) return;

    if (isListening) {
      stopListening();
    }

    onSend(trimmedText, isVoiceMessage);

    setText("");
    setIsVoiceMessage(false);
    resetTranscript();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-end gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-3">
        <VoiceButton
          isListening={isListening}
          isSupported={isSupported}
          onStart={handleVoiceStart}
          onStop={stopListening}
        />

        <textarea
          value={text}
          onChange={handleTextChange}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? "Listening..." : "Ask Jarvis anything..."}
          rows={1}
          disabled={disabled}
          className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-zinc-500 disabled:cursor-not-allowed disabled:opacity-50"
        />

        <button
          type="button"
          onClick={handleSend}
          disabled={!text.trim() || disabled}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </div>

      {isListening && (
        <p className="text-sm text-red-400">
          Listening... Speak now.
        </p>
      )}

      {error && (
        <p className="text-sm text-red-400">
          Microphone error: {error}
        </p>
      )}

      {!isSupported && (
        <p className="text-sm text-yellow-400">
          Speech recognition is not supported in this browser. Use Chrome or Edge.
        </p>
      )}
    </div>
  );
}