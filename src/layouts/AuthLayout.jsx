import { Link, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#003B73] p-4">
      <section className="w-full max-w-md rounded-2xl bg-white p-8">
        <Link to="/" className="mb-6 block text-center text-2xl font-bold text-[#003B73]">
          ArtMind
        </Link>
        <Outlet />
      </section>
    </main>
  );
}