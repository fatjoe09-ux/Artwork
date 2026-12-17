import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { useActivity } from "../../context/ActivityContext";
import ChatMessage from "../../components/chatbot/ChatMessage";

export default function ConversationPage() {
  const { conversationId } = useParams();
  const { conversations, getConversationMessages } = useActivity();

  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [error, setError] = useState("");

  const conversation = conversations.find(
    (item) => item.id === conversationId
  );

  useEffect(() => {
    let cancelled = false;

    async function loadMessages() {
      if (!conversationId || conversationId === "undefined") {
        setMessages([]);
        setError("Conversation ID is missing from the URL.");
        setLoadingMessages(false);
        return;
      }

      setLoadingMessages(true);
      setError("");

      try {
        const result = await getConversationMessages(conversationId);

        if (cancelled) return;

        if (result.error) {
          setMessages([]);
          setError(result.error.message || "Could not load this conversation.");
        } else {
          setMessages(result.data ?? []);
        }
      } catch {
        if (cancelled) return;

        setMessages([]);
        setError("Could not load this conversation. Please try again.");
      } finally {
        if (!cancelled) setLoadingMessages(false);
      }
    }

    loadMessages();

    return () => {
      cancelled = true;
    };
  }, [conversationId, getConversationMessages]);

  return (
    <section className="mx-auto w-full max-w-4xl">
      <Link
        to="/conversations"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#003B73] hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to chat history
      </Link>

      <header className="mb-6 mt-5 flex items-center gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#003B73]">
          <MessageCircle size={19} aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold text-slate-900">
            {conversation?.title || "Art assistant conversation"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Saved messages with the ArtMind assistant
          </p>
        </div>
      </header>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        {loadingMessages ? (
          <p className="py-8 text-center text-sm text-slate-500">
            Loading messages...
          </p>
        ) : error ? (
          <p role="alert" className="py-8 text-center text-sm text-red-600">
            {error}
          </p>
        ) : messages.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            This conversation has no messages yet.
          </p>
        ) : (
          messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}
      </div>
    </section>
  );
}