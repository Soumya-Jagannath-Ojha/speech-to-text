import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

import useClipboard from "react-use-clipboard";
import { FaMicrophone, FaStopCircle } from "react-icons/fa";

function Cmd() {

  const [textTocopy,setTextTocopy] = useState()
  const [isCopied, setCopied] = useClipboard(textTocopy)
  console.dir(textTocopy)

  const startListening = () =>
    SpeechRecognition.startListening({ continuous: true, language: "en-IN" });
  const { transcript, browserSupportsSpeechRecognition } = useSpeechRecognition(
    {}
  );
  if (!browserSupportsSpeechRecognition) {
    return null;
  }
  console.log(transcript.toString())

  return (
    <>
      <div className="bg-blue-100 w-full h-screen flex items-center justify-center">
        <div className="w-[50%] h-[60%] bg-white rounded-lg shadow-lg">
          <div className="btns w-full h-[20%]  flex  items-center gap-4 p-1">
            
            <button
              className="bg-blue-600 text-white w-[8%] flex items-center justify-center h-[60%] rounded"
              onClick={startListening}
            >
              <FaMicrophone size={30}/>
            </button>
            <button
              className="bg-red-500 text-white flex items-center justify-center w-[8%] h-[60%] rounded"
              onClick={SpeechRecognition.stopListening}
            >
              <FaStopCircle size={30} />
            </button>

            <button className="bg-green-500 text-white w-[25%] h-[60%] rounded"
            onClick={setCopied}
            >
               {isCopied ? "Copied" : "Copy to clipboard"}
            </button>
          </div>

          <div className="main-content p-2 border  h-[60%] m-2 " onClick={()=>setTextTocopy(transcript.toString())}>{transcript}</div>
        </div>
      </div>
    </>
  );
}

export default Cmd;
