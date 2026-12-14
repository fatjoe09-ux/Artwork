import { Link } from "react-router-dom";
import { MessageCircle, Clock3, RefreshCw } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useActivity } from "../../context/ActivityContext";

function formatDate(value) {
  if (!value) return "";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function formatActivity(value = "") {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) =>
    letter.toUpperCase()
  );
}

export default function DashboardPage() {
  const { profile } = useAuth();
  const {
    conversations,
    activities,
    loading,
    error,
    refreshHistory,
  } = useActivity();

  const firstName = profile?.full_name?.trim().split(" ")[0] || "art lover";

  return (
    <section className="mx-auto w-full max-w-7xl space-y-7">
      <header>
        <p className="text-sm font-medium text-[#003B73]">Your ArtMind space</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          Welcome, {firstName}
        </h1>
        <p className="mt-2 text-slate-600">
          Your conversations and activity are collected here.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <HistoryPanel
          title="Chat history"
          icon={<MessageCircle size={19} />}
          action={
            <Link to="/chat" className="text-sm font-semibold text-[#003B73]">
              Open assistant
            </Link>
          }
        >
          {loading ? (
            <p className="text-sm text-slate-500">Loading conversations...</p>
          ) : conversations.length ? (
            conversations.map((conversation) => (
              <div key={conversation.id} className="border-b py-4 last:border-0">
                <p className="font-medium text-slate-800">
                  {conversation.title || "Art assistant conversation"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatDate(conversation.updated_at)}
                </p>
              </div>
            ))
          ) : (
            <p className="py-4 text-sm text-slate-500">
              Your saved conversations will appear here.
            </p>
          )}
        </HistoryPanel>

        <HistoryPanel
          title="Activity history"
          icon={<Clock3 size={19} />}
          action={
            <button
              type="button"
              onClick={refreshHistory}
              className="flex items-center gap-1 text-sm font-semibold text-[#003B73]"
            >
              <RefreshCw size={14} />
              Refresh
            </button>
          }
        >
          {loading ? (
            <p className="text-sm text-slate-500">Loading activity...</p>
          ) : activities.length ? (
            activities.map((activity) => (
              <div key={activity.id} className="border-b py-4 last:border-0">
                <p className="font-medium text-slate-800">
                  {formatActivity(activity.activity_type)}
                  {activity.details?.title
                    ? ` · ${activity.details.title}`
                    : ""}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatDate(activity.created_at)}
                </p>
              </div>
            ))
          ) : (
            <p className="py-4 text-sm text-slate-500">
              Your activity will appear here as you use ArtMind.
            </p>
          )}
        </HistoryPanel>
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </section>
  );
}

function HistoryPanel({ title, icon, action, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-semibold text-slate-900">
          <span className="text-[#003B73]">{icon}</span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}