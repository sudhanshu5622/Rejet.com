import { Loader2 } from "lucide-react";

export default function Spinner({ full = false, label = "Loading" }) {
  return (
    <div className={`flex items-center justify-center gap-2 text-ink ${full ? "min-h-screen" : "py-10"}`} role="status">
      <Loader2 className="h-5 w-5 animate-spin text-brand" aria-hidden />
      <span className="text-sm">{label}</span>
    </div>
  );
}
