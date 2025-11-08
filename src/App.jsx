import { useState } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import useClipboard from "react-use-clipboard";
import { FaMicrophone, FaStopCircle } from "react-icons/fa";

function App() {
  const [textToCopy, setTextToCopy] = useState("");
  const [isCopied, setCopied] = useClipboard(textToCopy);
  const { transcript, browserSupportsSpeechRecognition } = useSpeechRecognition({});

  if (!browserSupportsSpeechRecognition) {
    return <span className="text-red-600 text-xl font-semibold">Browser doesn't support speech recognition.</span>;
  }

  const startListening = () =>
    SpeechRecognition.startListening({ continuous: true, language: "en-IN" });

  const stopListening = () => SpeechRecognition.stopListening();

  const sendTranscriptToServer = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/save-transcript", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });
      const data = await res.json();
      console.log("Server Response:", data);
      alert("Transcript sent successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="bg-white shadow-2xl rounded-2xl w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] p-6 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-center text-blue-700">🎙️ Speech to Text App</h1>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={startListening}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 px-4 py-2 rounded-lg shadow-md transition-all"
          >
            <FaMicrophone size={20} /> Start
          </button>

          <button
            onClick={stopListening}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold flex items-center justify-center gap-2 px-4 py-2 rounded-lg shadow-md transition-all"
          >
            <FaStopCircle size={20} /> Stop
          </button>

          <button
            onClick={setCopied}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-all"
          >
            {isCopied ? "✅ Copied!" : "Copy Text"}
          </button>

          <button
            onClick={sendTranscriptToServer}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-all"
          >
            Send to Backend
          </button>
        </div>

        <div
          className="border border-gray-300 rounded-lg p-4 h-60 overflow-y-auto bg-gray-50 cursor-pointer hover:bg-gray-100 transition-all"
          onClick={() => setTextToCopy(transcript.toString())}
        >
          {transcript ? (
            <p className="text-gray-800 text-lg leading-relaxed">{transcript}</p>
          ) : (
            <p className="text-gray-400 italic text-center">Start speaking and your words will appear here...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
