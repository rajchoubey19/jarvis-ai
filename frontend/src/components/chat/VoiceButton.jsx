import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";

export default function VoiceButton({
  isListening,
  isSupported,
  onStart,
  onStop,
}) {
  const handleClick = () => {
    if (!isSupported) return;

    if (isListening) {
      onStop();
    } else {
      onStart();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!isSupported}
      title={
        !isSupported
          ? "Speech recognition is not supported"
          : isListening
            ? "Stop listening"
            : "Start listening"
      }
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
        isListening
          ? "animate-pulse border-red-400 bg-red-500 text-white shadow-lg shadow-red-500/40"
          : "border-cyan-400/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20"
      } disabled:cursor-not-allowed disabled:opacity-40`}
      aria-label={isListening ? "Stop microphone" : "Use microphone"}
    >
      {isListening ? (
        <FaMicrophoneSlash size={18} />
      ) : (
        <FaMicrophone size={18} />
      )}
    </button>
  );
}