import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useActivity } from "../../context/ActivityContext";
import ChatMessage from "../../components/chatbot/ChatMessage";

export default function ConversationPage() {
  const { conversationId } = useParams();
  const { conversations, getConversationMessages } = useActivity();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const conversation = conversations.find(
    (item) => item.id === conversationId
  );

  useEffect(() => {
    let active = true;

    async function loadMessages() {
      setLoading(true);
      setError("");

      const { data, error } = await getConversationMessages(conversationId);

      if (!active) return;

      if (error) {
        setError(error.message);
        setMessages([]);
      } else {
        setMessages(data ?? []);
      }

      setLoading(false);
    }

    loadMessages();

    return () => {
      active = false;
    };
  }, [conversationId, getConversationMessages]);

  return (
    <section className="mx-auto w-full max-w-4xl">
      <Link
        to="/conversations"
        className="text-sm font-medium text-[#003B73] hover:underline"
      >
        ← Back to chat history
      </Link>

      <h1 className="mb-6 mt-4 text-2xl font-bold text-slate-900">
        {conversation?.title || "Art assistant conversation"}
      </h1>

      {loading ? (
        <p className="text-sm text-slate-500">Loading messages...</p>
      ) : error ? (
        <p role="alert" className="text-sm text-red-600">{error}</p>
      ) : messages.length === 0 ? (
        <p className="text-sm text-slate-500">This conversation has no messages.</p>
      ) : (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          {messages.map((message) => (
            <div key={message.id}>
              <ChatMessage message={message} />
              <p className="mt-1 text-right text-xs text-slate-400">
                {new Intl.DateTimeFormat(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(new Date(message.created_at))}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}