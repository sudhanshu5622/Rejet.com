import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, ArrowLeft } from "lucide-react";
import Logo from "../../components/common/Logo";
import { forgotPassword } from "../../services/authService";
import { errorMessage } from "../../services/api";

export default function ForgotPassword() {
  const [identifier, setIdentifier] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!identifier.trim()) return setError("Enter your email or username.");
    setBusy(true);
    try {
      const res = await forgotPassword(identifier.trim());
      setDone(res.data.message);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-100 p-4">
      <div className="w-full max-w-md rounded-lg border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <Logo className="mx-auto h-14" />
        <h1 className="mt-4 text-center text-xl font-bold text-charcoal">Reset your password</h1>
        <p className="mb-6 text-center text-sm text-ink">Your administrator will be notified and will set a new password for you.</p>

        {done ? (
          <div role="status" className="rounded-md border border-green-200 bg-green-50 px-3 py-3 text-sm text-green-800">{done}</div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            {error && <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
            <div>
              <label htmlFor="identifier" className="mb-1 block text-sm font-medium text-charcoal">Email or username</label>
              <input
                id="identifier" value={identifier} onChange={(e) => setIdentifier(e.target.value)}
                className="h-11 w-full rounded-md border border-neutral-300 px-3 text-base focus:border-brand"
              />
            </div>
            <button type="submit" disabled={busy} className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand font-semibold text-white hover:bg-brand-dark disabled:opacity-60">
              {busy && <Loader2 className="h-5 w-5 animate-spin" />} Request password reset
            </button>
          </form>
        )}
        <Link to="/login" className="mt-5 flex items-center justify-center gap-1 text-sm text-brand hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to sign in
        </Link>
      </div>
    </div>
  );
}
