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

          {/* Customer message */}
          <div className="flex items-end gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-rose-400 text-[10px] font-semibold text-white">
              PS
            </div>
            <div className="max-w-sm">
              <div className="rounded-2xl rounded-bl-md border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-800 shadow-sm">
                Hi, my payment failed but the money was deducted from my account 😟
              </div>
              <p className="mt-1 pl-1 text-[11px] text-stone-400">10:00 AM</p>
            </div>
          </div>

          {/* Your message */}
          <div className="flex justify-end">
            <div className="max-w-sm">
              <div className="rounded-2xl rounded-br-md bg-indigo-600 px-4 py-2.5 text-sm text-white shadow-sm shadow-indigo-200">
                Sorry about that! Could you share the transaction ID? I&apos;ll check it right away.
              </div>
              <p className="mt-1 pr-1 text-right text-[11px] text-stone-400">10:02 AM · Seen</p>
            </div>
          </div>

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