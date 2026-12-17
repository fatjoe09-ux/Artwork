import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useActivity } from "../../context/ActivityContext";

function formatDate(value) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function ConversationsPage() {
  const { conversations, loading, error } = useActivity();

  if (loading) {
    return <p className="text-sm text-slate-500">Loading conversations...</p>;
  }

  return (
    <section className="mx-auto w-full max-w-4xl">
      <header className="mb-7">
        <h1 className="text-2xl font-bold text-slate-900">Chat history</h1>
        <p className="mt-1 text-sm text-slate-500">
          Open a previous conversation with the ArtMind assistant.
        </p>
      </header>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {conversations.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-slate-600">
            You don’t have any saved conversations yet.
          </p>
          <Link
            to="/chat"
            className="mt-4 inline-block rounded-lg bg-[#003B73] px-4 py-2 text-sm font-semibold text-white"
          >
            Start chatting
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white px-5">
          {conversations
            .filter((conversation) => conversation.id)
            .map((conversation) => (
              <Link
                key={conversation.id}
                to={`/conversations/${conversation.id}`}
                className="flex items-center gap-4 py-4 hover:text-[#003B73]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#003B73]">
                  <MessageCircle size={19} aria-hidden="true" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-slate-800">
                    {conversation.title || "Art assistant conversation"}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {formatDate(conversation.updated_at)}
                  </span>
                </span>
              </Link>
            ))}
        </div>
      )}
    </section>
  );
}