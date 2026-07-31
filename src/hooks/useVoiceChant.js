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
  const processedResultIndexRef = useRef(0); // tracks which results we've already counted

  useEffect(() => {
    mantraTextRef.current = mantraText;
  }, [mantraText]);

  useEffect(() => {
    onEachChantRef.current = onEachChant;
  }, [onEachChant]);

  useEffect(() => {
    if (!isSupported) return;

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-IN"; // change to "hi-IN" for Hindi/Sanskrit

    recognition.onresult = (event) => {
      // Only process NEW final results we haven't counted yet
      for (let i = processedResultIndexRef.current; i < event.results.length; i++) {
        const result = event.results[i];
        if (!result.isFinal) continue;

        const transcript = result[0].transcript;
        setLastHeard(transcript);

        const matches = countMantraOccurrences(transcript, mantraTextRef.current);

        for (let m = 0; m < matches; m++) {
          onEachChantRef.current();
        }

        processedResultIndexRef.current = i + 1;
      }
    };

    recognition.onerror = (event) => {
      if (event.error === "no-speech") return;
      console.error("Voice chant error:", event.error);
      setError(event.error);
      shouldContinueRef.current = false;
      setIsListening(false);
    };

    recognition.onend = () => {
      if (shouldContinueRef.current) {
        try {
          recognition.start();
        } catch (e) {}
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
    processedResultIndexRef.current = 0; // reset counting for fresh session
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