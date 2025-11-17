import React, { useContext, useEffect, useState, useRef } from "react";
import { userDataContext } from "../context/userContext";
import { useNavigate } from "react-router";
import axios from "axios";
// 5:29 hr:min
function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } = useContext(userDataContext);
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const isSpeakingRef = useRef(false);
  const recognitionRef = useRef(null);
  const synth = window.speechSynthesis;

  const handleLogOut = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      setUserData(null);
      console.log(error);
    }
  };

  const startRecognition = () => {
    try {
      recognitionRef.current?.start();
      setListening(true);
    } catch (error) {
      if (!error.message.includes("start")) {
        console.error("Recognition error:", error);
      }
    }
  };

  const speak = (text, action) => {
    const utterance = new SpeechSynthesisUtterance(text);
    isSpeakingRef.current = true;

    utterance.onend = () => {
      isSpeakingRef.current = false;
      if (typeof action === "function") action(); // open tab or do something
      startRecognition(); // restart listening
    };

    synth.cancel(); // stop any previous speech
    synth.speak(utterance);
  };

  const handleCommand = (data) => {
    const { type, userInput, response } = data;

    const query = encodeURIComponent(userInput);

    // Define what should happen AFTER speaking
    let afterSpeechAction = null;

    if (type === "google-search") {
      afterSpeechAction = () =>
        window.open(`https://www.google.com/search?q=${query}`, "_blank");
    } else if (type === "youtube-search" || type === "youtube-play") {
      afterSpeechAction = () =>
        window.open(
          `https://www.youtube.com/results?search_query=${query}`,
          "_blank"
        );
    } else if (type === "instagram-open") {
      afterSpeechAction = () =>
        window.open("https://www.instagram.com/", "_blank");
    } else if (type === "facebook-open") {
      // Extract name or topic after the word "facebook"
      const match = userInput
        .toLowerCase()
        .match(/facebook(?: profile)? of (.+)/);
      if (match && match[1]) {
        const person = match[1].trim();
        const query = encodeURIComponent(person);
        window.open(
          `https://www.facebook.com/search/top/?q=${query}`,
          "_blank"
        );
      } else {
        window.open("https://www.facebook.com/", "_blank");
      }
      // afterSpeechAction = () => window.open("https://www.facebook.com/", "_blank");
    } else if (type === "weather-show") {
      afterSpeechAction = () =>
        window.open(
          `https://www.google.com/search?q=weather+${query}`,
          "_blank"
        );
    }

    // Speak and then do the action (if any)
    speak(response, afterSpeechAction);
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    (recognition.continuous = true), // keeps listening until manually stopped or an error occurs (instead of stopping after each sentence).
      (recognition.lang = "en-US"), //sets the speech recognition language to English (US
      (recognitionRef.current = recognition);

    const isRecognizingRef = { curret: false };
    const optimisedRecog = () => {
      if (!isSpeakingRef.current && !isRecognizingRef.current) {
        // speaking nhi ho rhi hai  and recognizintion nhi ho rhi hai
        try {
          recognition.start();
          console.log("Recoginition Requested to start");
        } catch (error) {
          if (error.name !== "InvalidStateError")
            console.log("recognition error:", error);
        }
      }
    };

    recognition.onstart = () => {
      console.log("Recognintion Started");
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onend = () => {
      console.log("Recognintion ended");
      isRecognizingRef.current = false;
      setListening(false);
    };

    if (!isSpeakingRef.current) {
      setTimeout(() => {
        optimisedRecog();
      }, 1000);
    }

    recognition.onerror = (e) => {
      console.log("recognition error", e.error);
      isRecognizingRef.current = false;
      setListening(false);
      if (e.error !== "aborted" && !isSpeakingRef.current) {
        setTimeout(() => {
          optimisedRecog();
        }, 1000);
      }
    };

    recognition.onresult = async (e) => {
      // console.log(e);
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      // console.log("heard " + transcript);
      // reply if assistantname includes in command
      if (
        transcript.toLowerCase().includes(userData.assistantName.toLowerCase())
      ) {
        recognition.stop();
        isRecognizingRef.current = false;
        setListening(false);
        const data = await getGeminiResponse(transcript);
        console.log(data);
        handleCommand(data);
      }
    };

    const fallback = setInterval(() => {
      if (!isSpeakingRef.current && !isRecognizingRef.current) {
        optimisedRecog();
      }
    }, 10000);
    optimisedRecog();
    return () => {
      recognition.stop();
      setListening(false);
      isRecognizingRef.current = false;
      clearInterval(fallback);
    };
  }, []);

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[#201f1f] to-[#03034d] flex justify-center items-center flex-col gap-[15px]">
      <button
        className="rounded-full text-semibold text-[19px] text-[black] min-w-[150px] h-[50px] shadow-lg bg-[white] hover:bg-blue-400 mt-[10px] absolute top-[20px] right-[20px] cursor-pointer"
        type="submit"
        onClick={handleLogOut}
      >
        LogOut
      </button>
      <button
        className="rounded-full text-semibold text-[19px] text-[black] min-w-[150px] h-[50px] shadow-lg bg-[white] hover:bg-blue-400 mt-[10px] absolute top-[80px] right-[20px] cursor-pointer"
        type="submit"
        onClick={() => navigate("/createAssistanat")}
      >
        Customize
      </button>

      <div className="w-[200px] h-[320px] flex justify-center items-center rounded-4xl overflow-hidden shadow-lg ">
        <img
          src={userData?.assistantImage}
          alt="assistantImage"
          className="h-full object-cover"
        />
      </div>
      <h1 className="text-white text-[25px] font-semibold">
        {userData?.assistantName}
      </h1>
    </div>
  );
}

export default Home;
