import React, { useState } from 'react'
interface MessageInputProps {
    onSend: (text: string) => void;

}
const MessageInput = ({ onSend }: MessageInputProps) => {
    const[text,setText]=useState<string>("")

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
    setText(e.target.value)
  }
  const handleSubmit = (e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
  }
  return (
    <form onSubmit={handleSubmit} className="border-t border-stone-100 bg-white p-4"> 
           <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 py-1.5 pl-5 pr-1.5 focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100">
          <input
                type="text"
                value={text}
                onChange={handleChange}
                placeholder="Type a message…"
                className="flex-1 bg-transparent text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none"
              />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-white transition hover:bg-indigo-700 active:scale-95"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </form>
  )
}

export default MessageInput