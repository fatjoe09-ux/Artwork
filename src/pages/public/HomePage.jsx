import { Link } from "react-router-dom";
import { artworks } from "../../data/artworks";

export default function HomePage() {
  const featuredArtworks = artworks.slice(0, 4);

  return (
    <div>
      {/* Landing page hero */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold uppercase tracking-wide text-[#003B73]">
            Art discovery, made personal
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
            Discover the stories behind the art you love.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Explore paintings, learn about their styles and colors, and get
            artwork insights from the ArtMind assistant.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/gallery"
              className="rounded-lg bg-[#003B73] px-6 py-3 font-semibold text-white hover:bg-[#0B2F5C]"
            >
              Explore the gallery
            </Link>

            <Link
              to="/signup"
              className="rounded-lg border border-[#003B73] px-6 py-3 font-semibold text-[#003B73] hover:bg-blue-50"
            >
              Create an account
            </Link>
          </div>
        </div>
      </section>

      {/* Artwork image preview */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                A glimpse into the gallery
              </h2>
              <p className="mt-2 text-slate-600">
                Discover paintings from the ArtMind collection.
              </p>
            </div>

            <Link
              to="/gallery"
              className="font-semibold text-[#003B73] hover:underline"
            >
              View all artwork →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredArtworks.map((artwork) => (
              <Link
                key={artwork.id}
                to={`/artwork/${artwork.id}`}
                className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={artwork.image}
                  alt={`${artwork.title} by ${artwork.artist}`}
                  className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
                />

                <div className="p-4">
                  <h3 className="truncate font-semibold text-slate-900">
                    {artwork.title}
                  </h3>
                  <p className="mt-1 truncate text-sm text-slate-600">
                    {artwork.artist}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What visitors can do */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-slate-900">
            Explore art your way
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl bg-slate-50 p-6">
              <h3 className="font-bold text-[#003B73]">Browse the collection</h3>
              <p className="mt-2 leading-6 text-slate-600">
                Explore paintings by style, subject, medium, and color.
              </p>
            </article>

            <article className="rounded-xl bg-slate-50 p-6">
              <h3 className="font-bold text-[#003B73]">
                Understand each artwork
              </h3>
              <p className="mt-2 leading-6 text-slate-600">
                Read artwork details and ask the assistant about its style,
                colors, and techniques.
              </p>
            </article>

            <article className="rounded-xl bg-slate-50 p-6">
              <h3 className="font-bold text-[#003B73]">Save your discoveries</h3>
              <p className="mt-2 leading-6 text-slate-600">
                Create an account to save favorites and keep your art activity
                together.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="bg-[#003B73] px-6 py-14 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to explore?</h2>
        <p className="mx-auto mt-3 max-w-xl text-blue-100">
          Browse the collection and discover artwork that catches your eye.
        </p>
        <Link
          to="/gallery"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-[#003B73] hover:bg-blue-50"
        >
          Visit the gallery
        </Link>
      </section>
    </div>
  );
}