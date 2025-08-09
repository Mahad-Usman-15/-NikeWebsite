import { useRef, FormEvent } from "react";
import { FaArrowCircleUp } from "react-icons/fa";

interface ChatMessage {
  hideinchat: boolean;
  role: string;
  text: string;
}

interface ChatProps {
  chathistory: ChatMessage[];
  setischathistory: (history: ChatMessage[] | ((prev: ChatMessage[]) => ChatMessage[])) => void;
  generatebotresponse: (history: ChatMessage[]) => void;
}

export default function Chat({ chathistory, setischathistory, generatebotresponse }: ChatProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  
  const handleformSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userMessage = inputRef.current?.value.trim();
    if (!userMessage) return;

    inputRef.current!.value = "";
    const newUserMessage: ChatMessage = {
      role: "user",
      text: userMessage,
      hideinchat: false
    };

    setischathistory((history: ChatMessage[]) => [...history, newUserMessage]);

    setTimeout(() => {
      const thinkingMessage: ChatMessage = {
        role: "model",
        text: "Thinking...",
        hideinchat: false
      };
      setischathistory((history: ChatMessage[]) => [...history, thinkingMessage]);
      generatebotresponse([...chathistory, newUserMessage]);
    }, 600);
  };

  return (
    <form 
      className="w-full block relative group gap-2 mt-2" 
      onSubmit={handleformSubmit}
    >
      <input 
        ref={inputRef} 
        type="text" 
        placeholder="Type here" 
        className="rounded-3xl w-full border border-gray-400 shadow-sm focus:outline-blue-900 placeholder:text-lg px-4 py-2 pr-10" 
        required
      />
      <button 
        type="submit" 
        className="absolute right-1 top-1/2 transform -translate-y-1/2"
        aria-label="Send message"
      >
        <FaArrowCircleUp className="text-blue-900 text-2xl rounded-2xl h-8 w-8 hover:opacity-80" />
      </button>
    </form>
  );
}