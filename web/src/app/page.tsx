import type { Message } from "@/types";
const Curret_User_Id = "agent-1";
const message: Message[] = [
  {
    id: "1",
    senderId: "customer-1",
    text: "Hi, my payment failed but the money was deducted from my account 😟",
    createdAt: new Date("2023-06-01T10:00:00Z"),
  },
  {
    id: "2",
    senderId: Curret_User_Id,
    text: "Sorry about that! Could you share the transaction ID? I&apos;ll check it right away.",
    createdAt: new Date("2023-06-01T10:02:00Z"),
  },
];
function formatTime(date: Date) {
  console.log( date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),'test')
  return date.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
  // const hours = date.getHours();
  // const minutes = date.getMinutes();
  // const ampm = hours >= 12 ? "PM" : "AM";
  // const formattedHours = hours % 12 || 12;
  // const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
  // return `${formattedHours}:${formattedMinutes} ${ampm}`;
}
export default function Home() {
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

          {message.map((msg)=>{
            const isOwn = msg.senderId === Curret_User_Id;
            if(isOwn){
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="flex max-w-[80%] flex-col items-end gap-1">
                    <div className="rounded-2xl rounded-br-none bg-indigo-600 px-4 py-3 text-sm text-white">
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-stone-400">
                      {formatTime(msg.createdAt)}
                    </span>
                  </div>
                </div>
              );
            }else{
              return (
                <div key={msg.id} className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-rose-400 text-[10px] font-semibold text-white">
                    PS
                  </div>
                  <div className="flex max-w-[80%] flex-col gap-1">
                    <div className="rounded-2xl rounded-bl-none border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900">
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-stone-400">
                      {formatTime(msg.createdAt)}
                    </span>
                  </div>
                </div>
              );
            }
          })}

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
        </section>

        {/* Input */}
        <form className="border-t border-stone-100 bg-white p-4">
          <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 py-1.5 pl-5 pr-1.5 focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100">
            <input
              type="text"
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
      </div>
    </main>
  );
}