import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-4 text-center">
      <h1 className="text-2xl font-bold text-charcoal">Page not found</h1>
      <p className="text-ink">Check the address, or go back to your dashboard.</p>
      <Link to="/" className="rounded-md bg-brand px-4 py-2 font-semibold text-white">Go to dashboard</Link>
    </div>
  );
}
