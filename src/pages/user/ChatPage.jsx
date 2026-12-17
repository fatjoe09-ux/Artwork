import { Sparkles } from "lucide-react";
import { useLocation } from "react-router-dom";
import Chatbot from "../../components/chatbot/Chatbot";

export default function ChatPage() {
  const { state } = useLocation();
  const artworkId = state?.artworkId ?? null;

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-5">
      <header className="flex items-center gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#003B73]">
          <Sparkles size={21} aria-hidden="true" />
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Art assistant
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ask about artworks, artists, colors, and styles in the collection.
          </p>
        </div>
      </header>

      <Chatbot artworkId={artworkId} />
    </section>
  );
}