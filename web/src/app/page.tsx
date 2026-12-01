"use client";
import type { Message } from "@/types";
const CURRENT_USER_ID = "agent-1";
import MessageBubble from "@/components/MessageBubble";
import { useState, useRef, useEffect } from "react";
import MessageInput from "@/components/MessageInput";
const initialMessages: Message[] = [
  {
    id: "1",
    senderId: "customer-1",
    text: "Hi, my payment failed but the money was deducted from my account 😟",
    createdAt: new Date("2023-06-01T10:00:00Z"),
  },
  {
    id: "2",
    senderId: CURRENT_USER_ID,
    text: "Sorry about that! Could you share the transaction ID? I'll check it right away.",
    createdAt: new Date("2023-06-01T10:02:00Z"),
  },
];

export default function Home() {
  const [messages,setMessages]=useState<Message[]>(initialMessages)
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior:"auto" });
  }, [messages]);
  const handleSend = (text: string) => {
    const newMessage: Message = {
      id: crypto.randomUUID(),
      senderId: CURRENT_USER_ID,
      text,
      createdAt: new Date(),
    };
    setMessages([...messages, newMessage]);
  };
  return (
    <main className="flex h-screen items-center justify-center p-0 sm:p-6">
      <div className="flex h-full w-full max-w-2xl flex-col overflow-hidden bg-white shadow-xl shadow-stone-300/50 sm:rounded-3xl sm:border sm:border-stone-200">
        {/* Header */}
        <header className="flex items-center gap-3 border-b border-stone-100 px-5 py-4">
          <div className="relative">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-rose-400 text-sm font-semibold text-white">
              PS
            </div>
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
          </div>

          <div className="flex-1">
            <h1 className="font-semibold text-stone-900">Priya Sharma</h1>
            <p className="text-xs text-stone-500">Online · Customer</p>
          </div>

          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            #TKT-1042 · Payment issue
          </span>
        </header>

        {/* Messages */}
        <section className="flex-1 space-y-4 overflow-y-auto bg-stone-50/60 px-5 py-6">
          {/* Date separator */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-stone-200" />
            <span className="text-[11px] font-medium uppercase tracking-wider text-stone-400">
              Today
            </span>
            <div className="h-px flex-1 bg-stone-200" />
          </div>

         {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isOwn={message.senderId === CURRENT_USER_ID}
            />
          ))}

          {/* Typing indicator */}
          <div className="flex items-end gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-rose-400 text-[10px] font-semibold text-white">
              PS
            </div>
            <div className="flex gap-1 rounded-2xl rounded-bl-md border border-stone-200 bg-white px-4 py-3">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-stone-400" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-stone-400 [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-stone-400 [animation-delay:300ms]" />
            </div>
          </div>
                  <div ref={bottomRef} />

        </section>
        {/* Input */}
        <MessageInput onSend={handleSend} />
      </div>
    </main>
  );
}