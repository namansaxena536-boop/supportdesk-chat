import type { Message } from '@/types';
interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}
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
export default function MessageBubble({ message, isOwn }: MessageBubbleProps) {
            if(isOwn){
              return (
                <div key={message.id} className="flex justify-end">
                  <div className="flex max-w-[80%] flex-col items-end gap-1">
                    <div className="rounded-2xl rounded-br-none bg-indigo-600 px-4 py-3 text-sm text-white">
                      {message.text}
                    </div>
                    <span className="text-[10px] text-stone-400">
                      {formatTime(message.createdAt)}
                    </span>
                  </div>
                </div>
              );
            }else{
              return (
                <div key={message.id} className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-rose-400 text-[10px] font-semibold text-white">
                    PS
                  </div>
                  <div className="flex max-w-[80%] flex-col gap-1">
                    <div className="rounded-2xl rounded-bl-none border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900">
                      {message.text}
                    </div>
                    <span className="text-[10px] text-stone-400">
                      {formatTime(message.createdAt)}
                    </span>
                  </div>
                </div>
              );
            }
}