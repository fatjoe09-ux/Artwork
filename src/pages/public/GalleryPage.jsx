import { useState } from "react";
import ArtworkGrid from "../../components/artwork/ArtworkGrid";
import { artworks } from "../../data/artworks";

export default function GalleryPage() {
  const [search, setSearch] = useState("");

  const filteredArtworks = artworks.filter((artwork) => {
    const searchableText = [
      artwork.title,
      artwork.artist,
      artwork.style,
      artwork.subject,
      artwork.medium,
      ...(artwork.colors ?? []),
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(search.trim().toLowerCase());
  });

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-[#003B73]">Artwork Gallery</h1>
        <p className="mt-2 text-slate-600">
          Explore paintings by artist, style, subject, or color.
        </p>
      </div>

      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search artworks..."
        aria-label="Search artworks"
        className="mb-8 w-full max-w-sm rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#003B73] focus:ring-2 focus:ring-blue-100"
      />

      <ArtworkGrid artworks={filteredArtworks} />
    </section>
  );
}