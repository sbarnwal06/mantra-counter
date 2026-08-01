import { useState, useRef, useCallback, useEffect } from "react";
import { countMantraOccurrences } from "../utils/textSimilarity";

const SpeechRecognitionAPI =
  typeof window !== "undefined" &&
  (window.SpeechRecognition || window.webkitSpeechRecognition);

export function useVoiceChant(mantraText, onEachChant) {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState(null);
  const [lastHeard, setLastHeard] = useState("");

  const recognitionRef = useRef(null);
  const shouldContinueRef = useRef(false);
  const isSupported = !!SpeechRecognitionAPI;

  const mantraTextRef = useRef(mantraText);
  const onEachChantRef = useRef(onEachChant);

  useEffect(() => {
    mantraTextRef.current = mantraText;
  }, [mantraText]);

  useEffect(() => {
    onEachChantRef.current = onEachChant;
  }, [onEachChant]);

  useEffect(() => {
    if (!isSupported) return;

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = false; // one phrase per session — more reliable than continuous mode
    recognition.interimResults = false;
    recognition.lang = "en-IN"; // change to "hi-IN" for Hindi/Sanskrit

    recognition.onresult = (event) => {
      const last = event.results[event.results.length - 1];
      if (!last.isFinal) return;

      const transcript = last[0].transcript;
      setLastHeard(transcript);

      const matches = countMantraOccurrences(transcript, mantraTextRef.current);
      for (let m = 0; m < matches; m++) {
        onEachChantRef.current();
      }
    };

    recognition.onerror = (event) => {
      if (event.error === "no-speech") return; // harmless, restart will handle it
      console.error("Voice chant error:", event.error);
      setError(event.error);
    };

    // Every session (whether it ended from a result, silence, or error) restarts
    // if the user hasn't tapped stop — this keeps continuous listening alive reliably
    recognition.onend = () => {
      if (shouldContinueRef.current) {
        setTimeout(() => {
          if (shouldContinueRef.current) {
            try {
              recognition.start();
            } catch (e) {
              // ignore "already started" race conditions
            }
          }
        }, 150); // small delay avoids "recognition already started" errors
      } else {
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      shouldContinueRef.current = false;
      recognition.stop();
    };
  }, [isSupported]);

  const start = useCallback(() => {
    if (!recognitionRef.current) return;
    setError(null);
    shouldContinueRef.current = true;
    recognitionRef.current.start();
    setIsListening(true);
  }, []);

  const stop = useCallback(() => {
    if (!recognitionRef.current) return;
    shouldContinueRef.current = false;
    recognitionRef.current.stop();
    setIsListening(false);
  }, []);

  return { isSupported, isListening, start, stop, error, lastHeard };
}