import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { artworks } from "../../data/artworks";
import { useAuth } from "../../context/AuthContext";
import { useActivity } from "../../context/ActivityContext";

const colorSwatches = {
  blue: "#3B82F6",
  red: "#EF4444",
  orange: "#F97316",
  yellow: "#EAB308",
  gold: "#C99A32",
  green: "#22A06B",
  violet: "#8B5CF6",
  purple: "#8B5CF6",
  black: "#1F2937",
  white: "#F8FAFC",
  cream: "#F3E9D2",
  brown: "#8B5E3C",
};

export default function ArtworkPage() {
  const { id } = useParams();
  const artwork = artworks.find((item) => item.id === id);

  const { user } = useAuth();
  const { favorites, addFavorite, removeFavorite } = useActivity();
  const navigate = useNavigate();

  const [savingFavorite, setSavingFavorite] = useState(false);
  const [error, setError] = useState("");

  if (!artwork) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Artwork not found
        </h1>
        <p className="mt-2 text-slate-600">
          It may have been removed or the link may be incorrect.
        </p>
        <Link
          to="/gallery"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#003B73] px-4 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} />
          Back to gallery
        </Link>
      </section>
    );
  }

  const favorite = favorites.find(
    (item) => item.artwork_id === artwork.id
  );

  async function toggleFavorite() {
    setError("");

    if (!user) {
      navigate("/login");
      return;
    }

    setSavingFavorite(true);

    const result = favorite
      ? await removeFavorite(favorite.id)
      : await addFavorite(artwork.id);

    setSavingFavorite(false);

    if (result?.error) {
      setError(result.error.message);
    }
  }

  return (
    <article className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8">
      <Link
        to="/gallery"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#003B73]"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to gallery
      </Link>

      <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Artwork image */}
        <div className="overflow-hidden rounded-2xl bg-slate-100">
          <img
            src={artwork.image}
            alt={`${artwork.title} by ${artwork.artist}`}
            className="max-h-[720px] min-h-[320px] w-full object-contain"
          />
        </div>

        {/* Artwork information */}
        <div className="py-1">
          <div className="flex flex-wrap gap-2">
            {[artwork.style, artwork.subject].filter(Boolean).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#003B73]"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            {artwork.title}
          </h1>

          <p className="mt-3 text-lg text-slate-600">
            {artwork.artist}
            {artwork.year ? ` · ${artwork.year}` : ""}
          </p>

          <div className="my-7 h-px bg-slate-200" />

          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              About this artwork
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-700">
              {artwork.description || "No description has been added yet."}
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Artwork details
            </h2>

            <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5 rounded-xl bg-slate-50 p-5">
              <div>
                <dt className="text-xs text-slate-500">Medium</dt>
                <dd className="mt-1 font-medium text-slate-800">
                  {artwork.medium || "Not specified"}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-500">Surface</dt>
                <dd className="mt-1 font-medium text-slate-800">
                  {artwork.surface || "Not specified"}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-500">Subject</dt>
                <dd className="mt-1 font-medium text-slate-800">
                  {artwork.subject || "Not specified"}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-500">Style</dt>
                <dd className="mt-1 font-medium text-slate-800">
                  {artwork.style || "Not specified"}
                </dd>
              </div>
            </dl>
          </section>

          {artwork.colors?.length > 0 && (
            <section className="mt-7">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Color palette
              </h2>

              <div className="mt-3 flex flex-wrap gap-3">
                {artwork.colors.map((color) => (
                  <span key={color} className="flex items-center gap-2 text-sm text-slate-600">
                    <span
                      className="h-5 w-5 rounded-full border border-slate-200"
                      style={{
                        backgroundColor:
                          colorSwatches[color.toLowerCase()] ?? "#CBD5E1",
                      }}
                      aria-hidden="true"
                    />
                    <span className="capitalize">{color}</span>
                  </span>
                ))}
              </div>
            </section>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={toggleFavorite}
              disabled={savingFavorite}
              aria-pressed={Boolean(favorite)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
            >
              <Heart
                size={18}
                className={favorite ? "fill-rose-500 text-rose-500" : ""}
                aria-hidden="true"
              />
              {savingFavorite
                ? "Saving..."
                : favorite
                  ? "Saved to favorites"
                  : "Save artwork"}
            </button>

           <Link
                to="/chat"
                state={{ artworkId: artwork.id }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#003B73] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0B2F5C]"
              >
                <Sparkles size={17} aria-hidden="true" />
                Ask the art assistant
                <MessageCircle size={16} aria-hidden="true" />
              </Link>
          </div>

          {error && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}