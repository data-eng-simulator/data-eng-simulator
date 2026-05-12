"use client";
import { useState, useEffect } from "react";
import Vapi from "@vapi-ai/web";

// Replace with your Public Key from Vapi Dashboard -> Account
const vapi = new Vapi("YOUR_VAPI_PUBLIC_KEY");

export default function InterviewRoom() {
  const [isInterviewing, setIsInterviewing] = useState(false);

  const startInterview = () => {
    setIsInterviewing(true);
    // Replace with your Assistant ID from the Vapi Dashboard
    vapi.start("YOUR_ASSISTANT_ID");
  };

  const endInterview = () => {
    vapi.stop();
    setIsInterviewing(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-4">
      <h1 className="text-4xl font-bold mb-8">Data Engineering Interview Simulator</h1>
      
      <div className={`w-64 h-64 rounded-full flex items-center justify-center border-4 ${isInterviewing ? 'border-green-500 animate-pulse' : 'border-slate-700'}`}>
        <div className="text-center">
           <p className="text-sm uppercase tracking-widest text-slate-400">Interviewer</p>
           <p className="font-mono">{isInterviewing ? "Listening..." : "Idle"}</p>
        </div>
      </div>

      <button
        onClick={isInterviewing ? endInterview : startInterview}
        className={`mt-12 px-8 py-4 rounded-full font-bold text-lg transition-all ${
          isInterviewing ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {isInterviewing ? "End Interview" : "Start Live Session"}
      </button>
    </div>
  );
}