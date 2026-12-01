import ChatWindow from "@/components/ChatWindow";
import {initialMessages } from "@/data/mockMessages";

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

        <ChatWindow initialMessages={initialMessages} />
      </div>
    </main>
  );
}