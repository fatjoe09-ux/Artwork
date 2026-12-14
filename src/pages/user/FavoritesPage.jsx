import { useActivity } from "../../context/ActivityContext";
import { artworks } from "../../data/artworks";
import { Heart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const { favorites, loading, removeFavorite } = useActivity();

  if (loading) {
    return <p className="text-sm text-slate-500">Loading favorites...</p>;
  }

  const favoriteArtworks = favorites
    .map((favorite) => ({
      favoriteId: favorite.id,
      artwork: artworks.find((artwork) => artwork.id === favorite.artwork_id),
    }))
    .filter((item) => item.artwork);

  return (
    <section className="mx-auto w-full max-w-7xl">
      <header className="mb-7">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-[#003B73]">
            <Heart size={20} aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Your favorites</h1>
            <p className="text-sm text-slate-500">
              Artwork you’ve saved to revisit.
            </p>
          </div>
        </div>
      </header>

      {favoriteArtworks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="font-medium text-slate-800">No favorites saved yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Explore the gallery and save artworks you like.
          </p>
          <Link
            to="/gallery"
            className="mt-4 inline-block rounded-lg bg-[#003B73] px-4 py-2 text-sm font-semibold text-white"
          >
            Browse gallery
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoriteArtworks.map(({ favoriteId, artwork }) => (
            <article
              key={favoriteId}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <Link to={`/artwork/${artwork.id}`}>
                <img
                  src={artwork.image}
                  alt={`${artwork.title} by ${artwork.artist}`}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </Link>

              <div className="flex items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <Link
                    to={`/artwork/${artwork.id}`}
                    className="font-semibold text-slate-900 hover:text-[#003B73]"
                  >
                    {artwork.title}
                  </Link>
                  <p className="mt-1 truncate text-sm text-slate-500">
                    {artwork.artist}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeFavorite(favoriteId)}
                  aria-label={`Remove ${artwork.title} from favorites`}
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}