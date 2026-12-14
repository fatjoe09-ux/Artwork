import ArtworkGrid from "./ArtworkGrid";

function Section({ title, description, artworks }) {
  return (
    <section className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-5 min-h-16">
        <h2 className="text-lg font-bold text-[#003B73]">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-slate-600">
          {description}
        </p>
      </div>

      {artworks.length > 0 ? (
        <ArtworkGrid artworks={artworks} />
      ) : (
        <p className="py-6 text-sm text-slate-500">
          No matching artworks yet.
        </p>
      )}
    </section>
  );
}

export default function RecommendationSections({ artworks = [] }) {
  if (artworks.length === 0) return null;

  const referenceArtwork = artworks[0];

  const otherArtworks = artworks.filter(
    (artwork) => artwork.id !== referenceArtwork.id
  );

  const similarStyles = otherArtworks
    .filter((artwork) => artwork.style === referenceArtwork.style)
    .slice(0, 3);

  const matchingColors = otherArtworks
    .filter((artwork) =>
      artwork.colors?.some((color) =>
        referenceArtwork.colors?.includes(color)
      )
    )
    .slice(0, 3);

  const popularPaintings = [...artworks]
    .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    .slice(0, 3);

  const trendingPaintings = [...artworks]
    .sort((a, b) => (b.trendScore ?? 0) - (a.trendScore ?? 0))
    .slice(0, 3);

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
      <Section
        title={`Similar art styles: ${referenceArtwork.style}`}
        description="More artworks in a similar style."
        artworks={similarStyles}
      />

      <Section
        title="Matching color themes"
        description={`Artwork featuring ${referenceArtwork.colors?.join(", ") || "similar colors"}.`}
        artworks={matchingColors}
      />

      <Section
        title="Popular paintings"
        description="Popular works from the collection."
        artworks={popularPaintings}
      />

      <Section
        title="Trending artwork categories"
        description="Artwork from categories gaining interest."
        artworks={trendingPaintings}
      />
    </div>
  );
}