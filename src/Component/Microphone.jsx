import { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { setSearchTerm } from "../features/countries/countriesSlice";

const AIAgent = () => {
  const dispatch = useDispatch();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  const recognitionRef = useRef(null);

  const speak = (message) => {
    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  };

  const handleCommand = (text) => {
    const command = text.toLowerCase();

    // Search country
    if (command.includes("show")) {
      const country = command.replace("show", "").trim();

      dispatch(setSearchTerm(country));

      speak(`Showing ${country}`);

      return;
    }

    // Find country
    if (command.includes("find")) {
      const country = command.replace("find", "").trim();

      dispatch(setSearchTerm(country));

      speak(`Searching for ${country}`);

      return;
    }

    speak("Sorry, I didn't understand.");
  };

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      speak("I'm listening");
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;

      setTranscript(text);

      handleCommand(text);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    recognition.start();
  };

  return (
    <div className="agent-container">
      <button onClick={startListening}>
        {isListening ? "Listening..." : "🎤 Ask Navi"}
      </button>

      <p>{transcript}</p>
    </div>
  );
};

export default AIAgent;