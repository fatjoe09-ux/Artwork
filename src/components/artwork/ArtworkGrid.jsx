import ArtworkCard from "./ArtworkCard";

export default function ArtworkGrid({ artworks = [] }) {
  if (artworks.length === 0) {
    return <p className="py-10 text-center text-slate-500">No artworks found.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork.id} artwork={artwork} />
      ))}
    </div>
  );
}