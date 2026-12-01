"use client";
import { useState, useRef, useEffect } from "react";
import type { Message } from "@/types";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import { CURRENT_USER_ID } from "@/data/mockMessages";

interface ChatWindowProps {
  initialMessages: Message[];
}

export default function ChatWindow({ initialMessages }: ChatWindowProps) {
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
    <>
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
      <MessageInput onSend={handleSend} />
    </>
  );
}