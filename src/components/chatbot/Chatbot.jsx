import { useState } from "react";
import { Bot, Palette, RotateCcw, Sparkles } from "lucide-react";
import { useActivity } from "../../context/ActivityContext";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

const starterPrompts = [
  "Explain the colors in this artwork",
  "What is impressionism?",
  "Recommend a landscape painting",
];

const welcomeMessage = {
  role: "assistant",
  content: "Hello! I can help you explore artworks, artists, styles, and techniques.",
};

export default function Chatbot({ artworkId = null }) {
  const { sendChatMessage } = useActivity();

  const [messages, setMessages] = useState([welcomeMessage]);
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);

  async function sendMessage(text) {
    const trimmedText = text?.trim();

    if (!trimmedText || loading) return;

    setMessages((current) => [
      ...current,
      { role: "user", content: trimmedText },
    ]);
    setLoading(true);

    const { data, error } = await sendChatMessage({
      message: trimmedText,
      conversationId,
      artworkId,
    });

    if (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: error.message || "I couldn’t get a response just now. Please try again.",
        },
      ]);
      setLoading(false);
      return;
    }

    setConversationId(data.conversationId);
    setMessages((current) => [
      ...current,
      { role: "assistant", content: data.reply },
    ]);
    setLoading(false);
  }

  function clearChat() {
    setMessages([welcomeMessage]);
    setConversationId(null);
  }

  return (
    <section className="mx-auto flex h-[min(720px,75vh)] min-h-[480px] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#003B73] text-white">
            <Sparkles size={20} aria-hidden="true" />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              ArtMind Assistant
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Ready to explore art with you
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={clearChat}
          disabled={loading || messages.length === 1}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-500 transition hover:bg-slate-100 hover:text-[#003B73] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Start a new conversation"
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span className="hidden sm:inline">New chat</span>
        </button>
      </header>

      <div
        className="flex-1 space-y-5 overflow-y-auto bg-slate-50/60 px-4 py-6 sm:px-6"
        aria-live="polite"
      >
        {messages.length === 1 && (
          <div className="mx-auto max-w-lg py-6 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-[#003B73]">
              <Palette size={25} aria-hidden="true" />
            </div>

            <h3 className="text-lg font-semibold text-slate-900">
              What would you like to discover?
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Ask about an artwork, artist, color palette, or painting style in
              the collection.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  disabled={loading}
                  className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#003B73] disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <ChatMessage
            key={`${message.role}-${index}`}
            message={message}
          />
        ))}

        {loading && (
          <div className="flex items-center gap-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-100 text-[#003B73]">
              <Bot size={16} aria-hidden="true" />
            </div>

            <div className="rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
              Thinking about it...
            </div>
          </div>
        )}
      </div>

      <ChatInput onSend={sendMessage} disabled={loading} />
    </section>
  );
}