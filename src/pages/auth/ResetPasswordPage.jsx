import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ResetPasswordPage() {
  const { user, loading: authLoading, updatePassword } = useAuth();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!user) {
      setError("Open this page using the password reset link in your email.");
      return;
    }

    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setSaving(true);
    const { error } = await updatePassword(password);
    setSaving(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage("Your password has been updated.");
    setPassword("");
    setConfirmPassword("");
  }

  if (authLoading) {
    return <p className="text-sm text-slate-600">Checking reset link...</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[#003B73]">Set a new password</h1>
        <p className="mt-1 text-sm text-slate-600">
          Choose a new password for your ArtMind account.
        </p>
      </div>

      <input
        className="w-full rounded-lg border p-3"
        type="password"
        autoComplete="new-password"
        placeholder="New password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        minLength={6}
        required
      />

      <input
        className="w-full rounded-lg border p-3"
        type="password"
        autoComplete="new-password"
        placeholder="Confirm new password"
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        minLength={6}
        required
      />

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      {message && (
        <div role="status" className="text-sm text-green-700">
          <p>{message}</p>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-2 underline"
          >
            Go to login
          </button>
        </div>
      )}

      <button
        type="submit"
        disabled={saving || !user}
        className="w-full rounded-lg bg-[#003B73] p-3 font-semibold text-white disabled:opacity-60"
      >
        {saving ? "Updating..." : "Update password"}
      </button>

      {!user && (
        <p className="text-sm text-slate-500">
          Need a new link? <Link to="/forgot-password" className="text-[#003B73]">Request one</Link>
        </p>
      )}
    </form>
  );
}