import { useState } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LogIn, Loader2 } from "lucide-react";
import Logo from "../../components/common/Logo";
import { useAuth } from "../../context/AuthContext";
import { errorMessage } from "../../services/api";
import { homePathFor } from "../../utils/roles";

export default function Login() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!loading && user) return <Navigate to={homePathFor(user.role)} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!identifier.trim() || !password) return setError("Enter your email or username and your password.");
    setBusy(true);
    try {
      const u = await login(identifier.trim(), password);
      navigate(homePathFor(u.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err, "Sign in failed. Try again."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-100 p-4">
      <div className="w-full max-w-md rounded-lg border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <Logo className="mx-auto h-16" />
        <h1 className="mt-4 text-center text-xl font-bold text-charcoal">R&amp;D Repair Tracking</h1>
        <p className="mb-6 text-center text-sm text-ink">Radhe Enterprise - sign in to continue</p>

        <form onSubmit={submit} noValidate className="space-y-4">
          {error && (
            <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}
          <div>
            <label htmlFor="identifier" className="mb-1 block text-sm font-medium text-charcoal">Email or username</label>
            <input
              id="identifier" autoComplete="username" value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="h-11 w-full rounded-md border border-neutral-300 px-3 text-base focus:border-brand"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-charcoal">Password</label>
            <div className="relative">
              <input
                id="password" type={show ? "text" : "password"} autoComplete="current-password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 w-full rounded-md border border-neutral-300 px-3 pr-12 text-base focus:border-brand"
              />
              <button
                type="button" onClick={() => setShow((s) => !s)}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink"
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <button
            type="submit" disabled={busy}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <LogIn className="h-5 w-5" />}
            {busy ? "Signing in" : "Sign in"}
          </button>
          <div className="text-center">
            <Link to="/forgot-password" className="text-sm text-brand hover:underline">Forgot password?</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
