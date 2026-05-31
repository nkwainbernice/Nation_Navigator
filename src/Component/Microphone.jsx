import React, { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  setSearchTerm,
  setRegion,
} from "../features/countries/countriesSlice";

import { detectIntent } from "../utils/intendDetector";

const Microphone = () => {
  const dispatch = useDispatch();

  const { countries } = useSelector((state) => state.countries);
  const { voiceEnabled } = useSelector((state) => state.settings);

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [pendingCommand, setPendingCommand] = useState(null);

  const recognitionRef = useRef(null);

  // 🧹 CLEAN TEXT
  const cleanVoiceText = (text) => {
    return text
      .toLowerCase()
      .replace(/[.,!?]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  };

  // 🔊 SPEAK (ONLY ONCE, FIXED)
  const speak = (message) => {
    if (!voiceEnabled) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "en-US";

    window.speechSynthesis.speak(utterance);
  };

  // 🌍 FIND COUNTRY
  const findCountry = (name) => {
    return countries.find(
      (c) =>
        c.name?.common?.toLowerCase() === name?.toLowerCase()
    );
  };

  // 🚀 PREPARE COMMAND ONLY
  const handleCommand = (text) => {
    const cleanedText = cleanVoiceText(text);
    const result = detectIntent(cleanedText);

    setPendingCommand({ result, cleanedText });
  };

  // ✔ APPROVE COMMAND
  const approveCommand = () => {
    if (!pendingCommand) return;

    const { result } = pendingCommand;

    switch (result.intent) {
      case "search_country":
        dispatch(setSearchTerm(result.country));
        setResponse(`Searching for ${result.country}`);
        speak(`Searching for ${result.country}`);
        break;

      case "filter_region":
        dispatch(setRegion(result.region));
        setResponse(`Showing countries in ${result.region}`);
        speak(`Showing countries in ${result.region}`);
        break;

      case "capital_question": {
        const country = findCountry(result.country);

        if (!country) {
          setResponse("Country not found");
          speak("Country not found");
          break;
        }

        const capital = country.capital?.[0] || "Unknown";
        const message = `The capital of ${country.name.common} is ${capital}`;

        setResponse(message);
        speak(message);
        break;
      }

      case "country_info": {
        const country = findCountry(result.country);

        if (!country) {
          setResponse("Country not found");
          speak("Country not found");
          break;
        }

        const info = `
          ${country.name.common} is located in ${country.region}.
          Its capital is ${country.capital?.[0] || "Unknown"}.
          Population is ${country.population.toLocaleString()}.
        `;

        setResponse(info);
        speak(info);
        break;
      }

      case "largest_population": {
        const largest = [...countries].sort(
          (a, b) => b.population - a.population
        )[0];

        const message = `
          ${largest.name.common}
          has the largest population with
          ${largest.population.toLocaleString()}
          people.
        `;

        setResponse(message);
        speak(message);
        break;
      }

      default:
        setResponse("Sorry, I didn't understand that.");
        speak("Sorry, I didn't understand that.");
    }

    setPendingCommand(null);
  };

  // ❌ CANCEL
  const cancelCommand = () => {
    setPendingCommand(null);
    setTranscript("");
  };

  // 🎤 START LISTENING
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in your browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setResponse("Listening...");
    };

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;

      setTranscript(spokenText);
      handleCommand(spokenText);
    };

    recognition.onerror = () => {
      setResponse("Voice recognition error.");
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <div className="microphone-container">
      <button className="mic-btn" onClick={startListening}>
        {isListening ? "🎙 Listening..." : "🎤 Ask Navi"}
      </button>

      {/* USER TEXT */}
      {transcript && (
        <p>
          <strong>You:</strong> {transcript}
        </p>
      )}

      {/* CONFIRM UI */}
      {pendingCommand && (
        <div className="confirm-box">
          <p>
            <strong>Confirm:</strong>{" "}
            {pendingCommand.cleanedText}
          </p>

          <button onClick={approveCommand}>✔ Approve</button>
          <button onClick={cancelCommand}>❌ Cancel</button>
        </div>
      )}

      {/* RESPONSE */}
      {response && (
        <p>
          <strong>Navi:</strong> {response}
        </p>
      )}
    </div>
  );
};

export default Microphone;