import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ForgotPasswordPage() {
  const { sendPasswordReset } = useAuth();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    const { error } = await sendPasswordReset(email.trim());

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage(
      "If an account uses that email, a password reset link has been sent."
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#003B73]">Forgot password?</h1>
        <p className="mt-1 text-sm text-slate-600">
          Enter your account email and we’ll send you a reset link.
        </p>
      </div>

      <input
        className="w-full rounded-lg border p-3"
        type="email"
        autoComplete="email"
        placeholder="Email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {message && <p role="status" className="text-sm text-green-700">{message}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-[#003B73] p-3 font-semibold text-white disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send reset link"}
      </button>

      <Link to="/login" className="block text-center text-sm text-[#003B73]">
        Back to log in
      </Link>
    </form>
  );
}