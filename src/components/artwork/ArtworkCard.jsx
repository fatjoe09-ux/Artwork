import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useActivity } from "../../context/ActivityContext";

export default function ArtworkCard({ artwork }) {
  const { user } = useAuth();
  const { favorites, addFavorite, removeFavorite } = useActivity();
  const navigate = useNavigate();

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const favorite = favorites.find(
    (item) => item.artwork_id === artwork.id
  );

  async function toggleFavorite() {
    setError("");

    if (!user) {
      navigate("/login");
      return;
    }

    setSaving(true);

    const result = favorite
      ? await removeFavorite(favorite.id)
      : await addFavorite(artwork.id);

    setSaving(false);

    if (result?.error) {
      setError(result.error.message);
    }
  }

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-md">
      <div className="relative">
        <Link to={`/artwork/${artwork.id}`} aria-label={`View ${artwork.title}`}>
          <img
            src={artwork.image}
            alt={`${artwork.title} by ${artwork.artist}`}
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
        </Link>

        <button
          type="button"
          onClick={toggleFavorite}
          disabled={saving}
          aria-label={
            favorite
              ? `Remove ${artwork.title} from favorites`
              : `Add ${artwork.title} to favorites`
          }
          aria-pressed={Boolean(favorite)}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-slate-600 shadow-sm transition hover:scale-105 hover:text-rose-600 disabled:opacity-50"
        >
          <Heart
            size={19}
            aria-hidden="true"
            className={favorite ? "fill-rose-500 text-rose-500" : ""}
          />
        </button>
      </div>

      <div className="p-4">
        <Link
          to={`/artwork/${artwork.id}`}
          className="font-semibold text-slate-900 hover:text-[#003B73]"
        >
          {artwork.title}
        </Link>

        <p className="mt-1 text-sm text-slate-500">{artwork.artist}</p>

        <p className="mt-3 text-xs text-slate-500">
          {artwork.style} · {artwork.medium}
        </p>

        {error && (
          <p role="alert" className="mt-2 text-xs text-red-600">
            {error}
          </p>
        )}
      </div>
    </article>
  );
}