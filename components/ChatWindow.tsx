"use client";

import { useState, useRef, useEffect, useOptimistic } from "react";
import { Send, User, Bot, Loader2, Sparkles } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Message = {
  id: string;
  content: string;
  isAI: boolean;
  createdAt?: Date;
};

interface ChatWindowProps {
  initialMessages: Message[];
  userId: string;
  groupId?: string;
}

export default function ChatWindow({ initialMessages, userId, groupId }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage: Message) => [...state, newMessage]
  );

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [optimisticMessages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      content: input,
      isAI: false,
      createdAt: new Date(),
    };

    const currentInput = input;
    setInput("");
    addOptimisticMessage(userMsg);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ userId, message: currentInput, groupId }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await response.json();

      if (data.error) {
        alert(data.error);
      } else {
        const aiMsg: Message = {
          id: Math.random().toString(),
          content: data.response,
          isAI: true,
          createdAt: new Date(),
        };
        setMessages((prev) => [...prev, userMsg, aiMsg]);
      }
    } catch (err) {
      console.error("Failed to send message", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[550px] w-full bg-transparent">
      {/* Zone des messages */}
      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide"
      >
        {optimisticMessages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10">
                    <Sparkles className="text-purple-400/50" size={32} />
                </div>
                <p className="text-zinc-500 text-sm font-medium max-w-[200px]">
                    Pose-moi n'importe quelle question sur tes cours !
                </p>
            </div>
        )}

        {optimisticMessages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "flex gap-4 group transition-all duration-300 animate-in fade-in slide-in-from-bottom-2",
              m.isAI ? "items-start" : "items-end flex-row-reverse"
            )}
          >
            <div
              className={cn(
                "w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-lg border",
                m.isAI 
                  ? "bg-gradient-to-tr from-purple-600 to-blue-600 border-white/10 text-white" 
                  : "bg-white border-zinc-200 text-zinc-900"
              )}
            >
              {m.isAI ? <Bot size={18} /> : <User size={18} />}
            </div>
            
            <div
              className={cn(
                "max-w-[75%] px-5 py-3.5 rounded-[1.5rem] text-sm leading-relaxed shadow-sm",
                m.isAI 
                  ? "bg-white/5 border border-white/10 text-zinc-200 backdrop-blur-sm rounded-tl-none" 
                  : "bg-blue-600 text-white rounded-br-none shadow-blue-500/20"
              )}
            >
              {m.content}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-4 items-start animate-pulse">
            <div className="w-9 h-9 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
              <Loader2 className="animate-spin text-purple-400" size={18} />
            </div>
            <div className="px-5 py-3.5 rounded-[1.5rem] bg-white/5 border border-white/10 text-zinc-500 text-sm rounded-tl-none italic">
                Gemini analyse ta demande...
            </div>
          </div>
        )}
      </div>

      {/* Barre d'entrée */}
      <div className="p-4 bg-white/5 border-t border-white/10">
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pose ta question ici... (-10 pts)"
            className="w-full bg-zinc-800/50 text-white border border-white/10 rounded-2xl pl-5 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-zinc-600 text-sm"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2.5 bg-gradient-to-tr from-purple-600 to-blue-600 text-white rounded-xl hover:scale-105 active:scale-95 disabled:opacity-30 disabled:hover:scale-100 transition-all shadow-lg shadow-purple-500/20"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="mt-2 text-[10px] text-center text-zinc-600 font-bold uppercase tracking-widest">
            Appuyez sur Entrée pour envoyer • Propulsé par Google Gemini Pro
        </p>
      </div>
    </div>
  );
}
