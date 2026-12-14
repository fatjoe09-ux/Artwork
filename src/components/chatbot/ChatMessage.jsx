import { Bot, UserRound } from "lucide-react";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex items-end gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-100 text-[#003B73]">
          <Bot size={16} aria-hidden="true" />
        </div>
      )}

      <p
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[75%] ${
          isUser
            ? "rounded-br-md bg-[#003B73] text-white"
            : "rounded-bl-md bg-white text-slate-700 shadow-sm"
        }`}
      >
        {message.content}
      </p>

      {isUser && (
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-200 text-slate-600">
          <UserRound size={16} aria-hidden="true" />
        </div>
      )}
    </div>
  );
}