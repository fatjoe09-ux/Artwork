import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function SignUpPage() {
  const { signUp } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    const { data, error } = await signUp({
      fullName: fullName.trim(),
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage(
      data.session
        ? "Your account has been created and you are signed in."
        : "Account created. Check your email to confirm your account."
    );

    setFullName("");
    setEmail("");
    setPassword("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#003B73]">Create account</h1>
        <p className="mt-1 text-sm text-slate-600">
          Sign up to save artwork and chat about art.
        </p>
      </div>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">Full name</span>
        <input
          className="w-full rounded-lg border p-3"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          required
        />
      </label>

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
          autoComplete="new-password"
          placeholder="At least 6 characters"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={6}
          required
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {message && (
        <p role="status" className="text-sm text-green-700">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-[#003B73] p-3 font-semibold text-white disabled:opacity-60"
      >
        {loading ? "Creating account..." : "Sign up"}
      </button>

      <p className="text-sm text-slate-600">
        Already registered?{" "}
        <Link className="font-medium text-[#003B73]" to="/login">
          Log in
        </Link>
      </p>
    </form>
  );
}