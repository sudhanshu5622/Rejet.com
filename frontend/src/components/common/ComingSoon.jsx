import { Hammer } from "lucide-react";

export default function ComingSoon({ title, phase }) {
  return (
    <div className="rounded-lg border border-dashed border-neutral-300 bg-white p-8 text-center">
      <Hammer className="mx-auto mb-3 h-8 w-8 text-ink" aria-hidden />
      <h2 className="text-lg font-semibold text-charcoal">{title}</h2>
      <p className="mt-1 text-sm text-ink">This page is built in {phase}.</p>
    </div>
  );
}
