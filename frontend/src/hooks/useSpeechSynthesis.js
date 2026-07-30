import { useCallback, useEffect, useRef, useState } from "react";

export default function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(true);

  const voicesRef = useRef([]);

  useEffect(() => {
  if (!("speechSynthesis" in window)) {
    setIsSupported(false);
    return;
  }

  const loadVoices = () => {
    const voices = window.speechSynthesis.getVoices();

    voicesRef.current = voices;

  };

  loadVoices();

  window.speechSynthesis.addEventListener(
    "voiceschanged",
    loadVoices
  );

  return () => {
    window.speechSynthesis.cancel();

    window.speechSynthesis.removeEventListener(
      "voiceschanged",
      loadVoices
    );
  };
}, []);

  const stopSpeaking = useCallback(() => {
    if (!isSupported) return;

    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [isSupported]);

  const speak = useCallback(
    (text) => {
      if (!isSupported || !text?.trim()) return;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      const voices = voicesRef.current;

      const preferredVoice =
  voices.find((voice) =>
    voice.name === "Google UK English Male"
  ) ||
  voices.find((voice) =>
    voice.name === "Microsoft Mark - English (United States)"
  ) ||
  voices.find((voice) =>
    voice.name === "Microsoft David - English (United States)"
  ) ||
  voices.find((voice) =>
    voice.lang.startsWith("en")
  );

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.lang = preferredVoice?.lang || "en-IN";
      utterance.rate = 0.88;
      utterance.pitch = 0.75;
      utterance.volume = 1;

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSupported]
  );

  return {
    speak,
    stopSpeaking,
    isSpeaking,
    isSupported,
  };
}