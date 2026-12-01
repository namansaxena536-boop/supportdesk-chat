import type { Message } from '@/types';
export const CURRENT_USER_ID = "agent-1";
export const initialMessages: Message[] = [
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