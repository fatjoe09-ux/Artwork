import { useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const message = text.trim();
    if (!message || disabled) return;

    onSend(message);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-slate-100 bg-white p-4">
      <div className="flex items-end gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-2 focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100">
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form.requestSubmit();
            }
          }}
          placeholder="Ask about an artwork..."
          aria-label="Message the ArtMind assistant"
          rows={1}
          className="max-h-28 min-h-10 flex-1 resize-y bg-transparent px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />

        <button
          type="submit"
          disabled={disabled || !text.trim()}
          aria-label="Send message"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#003B73] text-white transition hover:bg-[#0B2F5C] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowUp size={19} aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2 text-center text-xs text-slate-400">
        ArtMind can make mistakes. Check important artwork facts.
      </p>
    </form>
  );
}