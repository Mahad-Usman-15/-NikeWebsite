"use client"
import { useState } from "react";
import { SiChatbot } from "react-icons/si";
import { FaChevronDown } from "react-icons/fa";
import { information } from "./companyinfo";
import Chat from "./chatform";

interface ChatMessage {
  hideinchat: boolean;
  role: string;
  text: string;
}

export default function Chatbot() {
  const [isclick, setisclick] = useState(false);
  const [chathistory, setischathistory] = useState<ChatMessage[]>([{
    hideinchat: true,
    role: "user",
    text: information
  }]);

  const generatebotresponse = async (history: ChatMessage[]) => {
    const formattedHistory = history.map(({ role, text }) => ({ 
      role, 
      parts: [{ text }] 
    }));
    
    const updataResponse = (text: string) => {
      setischathistory((prev) => [
        ...prev.filter((msg) => msg.text !== "Thinking..."), 
        { role: "model", text, hideinchat: false }
      ]);
    };

    // const requestOptions = {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ contents: formattedHistory })
    // };

    
try {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: formattedHistory }),
  });

  const data = await response.json();
  if (data.message) updataResponse(data.message);
  else updataResponse("No response from Gemini.");
} catch (error) {
  console.error(error);
  updataResponse("Sorry, I'm having trouble responding right now.");
}



  //   try { 
  //     let response = await fetch(process.env.GEMINI_API_KEY || "", requestOptions);
  //     let data = await response.json();

  //     if (!response.ok) throw new Error(data.error?.message || "Something went wrong");

  //     const apiResponse = data.candidates[0].content.parts[0].text.trim();
  //     updataResponse(apiResponse);
  //   } catch (error) {
  //     console.error(error);
  //     updataResponse("Sorry, I'm having trouble responding right now. Please try again later.");
  //     console.log("Error")
  //   }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <div className="relative group">
        <button 
          onClick={() => setisclick(!isclick)} 
          aria-label={isclick ? "Close chat" : "Open chat"}
        >
          {isclick ? 
            <FaChevronDown className="fill-blue-900 bg-white px-2 py-2 rounded-3xl h-12 w-12 bottom-8 right-8 outline-blue-600 focus:to-blue-300" /> : 
            <SiChatbot className="fill-blue-900 bg-white px-2 py-2 rounded-3xl h-12 w-12 bottom-8 right-8 outline-blue-600 focus:to-blue-300" />
          } 
        </button>
        <div className="absolute hidden group-hover:block right-full mr-3 top-1/2 transform -translate-y-1/2">
          <div className="relative bg-[#E2E2B6] text-[#6EACDA] font-bold text-xl px-2 py-2 rounded-lg whitespace-nowrap">
            {/* Tooltip content if needed */}
          </div>
        </div>
        {isclick && (
          <div className="max-w-md bg-white flex flex-col items-center justify-between px-4 py-4 rounded-2xl h-[400px] overflow-y-auto scrollbar">
            <span className="flex flex-row items-center gap-2 w-full">
              <SiChatbot className="fill-blue-900 bg-white px-2 py-2 rounded-3xl h-10 w-10 outline-blue-600 focus:to-blue-300" />
              <h1 className="font-semibold bg-blue-300 rounded-e-3xl rounded-t-3xl px-2 py-2 text-xl">
                How can I help you?
              </h1>
            </span>
            <div className="max-w-md flex-1 overflow-y-auto my-4">
              {chathistory
                .filter(chat => !chat.hideinchat)
                .map((chat, index) => (
                  <div 
                    key={index} 
                    className={`mb-2 p-2 rounded-lg ${
                      chat.role === "model" ? 
                        "bg-gray-100 text-gray-800 self-start" : 
                        "bg-blue-100 text-blue-800 self-end"
                    }`}
                  >
                  
                    <p className="">{chat.text}</p>
                  </div>
                ))
              }
            </div>
            <Chat 
              chathistory={chathistory}
              setischathistory={setischathistory} 
              generatebotresponse={generatebotresponse} 
            />
          </div>
        )}
      </div>
    </div>
  );
}
