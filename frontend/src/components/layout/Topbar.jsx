import { Menu } from "lucide-react";

export default function Topbar({ title, onMenu }) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-neutral-200 bg-white px-4">
      <button onClick={onMenu} className="-ml-2 rounded p-2 text-charcoal lg:hidden" aria-label="Open menu">
        <Menu className="h-5 w-5" />
      </button>
      <h1 className="truncate text-base font-semibold text-charcoal">{title}</h1>
    </header>
  );
}
