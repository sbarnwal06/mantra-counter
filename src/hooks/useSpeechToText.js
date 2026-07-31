import { useState, useRef, useCallback, useEffect } from "react";

const SpeechRecognitionAPI =
  typeof window !== "undefined" &&
  (window.SpeechRecognition || window.webkitSpeechRecognition);

export function useSpeechToText(onResult) {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState(null);
  const recognitionRef = useRef(null);
  const isSupported = !!SpeechRecognitionAPI;

  useEffect(() => {
    if (!isSupported) return;

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-IN";

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setError(null);
      onResult(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Speech-to-text error:", event.error);

      const messages = {
        network: "Network issue — check internet, disable ad-blocker, or try Chrome browser.",
        "not-allowed": "Microphone permission denied. Please allow mic access.",
        "no-speech": "No speech detected. Try again.",
        "audio-capture": "No microphone found.",
      };

      setError(messages[event.error] || `Error: ${event.error}`);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;

    return () => recognition.stop();
  }, [isSupported, onResult]);

  const start = useCallback(() => {
    if (!recognitionRef.current) return;
    setError(null);
    recognitionRef.current.start();
    setIsListening(true);
  }, []);

  return { isSupported, isListening, start, error };
}