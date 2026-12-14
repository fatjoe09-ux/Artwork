import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await signIn({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/dashboard", { replace: true });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#003B73]">Log in</h1>
        <p className="mt-1 text-sm text-slate-600">
          Welcome back to ArtMind.
        </p>
      </div>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">Email</span>
        <input
          className="w-full rounded-lg border p-3"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">Password</span>
        <input
          className="w-full rounded-lg border p-3"
          type="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </label>

      <div className="text-right">
        <Link
          to="/forgot-password"
          className="text-sm text-[#003B73] hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-[#003B73] p-3 font-semibold text-white disabled:opacity-60"
      >
        {loading ? "Logging in..." : "Log in"}
      </button>

      <p className="text-sm text-slate-600">
        No account?{" "}
        <Link className="font-medium text-[#003B73]" to="/signup">
          Sign up
        </Link>
      </p>
    </form>
  );
}