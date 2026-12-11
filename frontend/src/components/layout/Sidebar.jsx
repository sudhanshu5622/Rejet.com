import { NavLink } from "react-router-dom";
import { LogOut, X } from "lucide-react";
import Logo from "../common/Logo";

// Shared presentation for both panels. AdminSidebar / EmployeeSidebar only supply the links.
export default function Sidebar({ links, user, onLogout, open, onClose, panelLabel }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={onClose} aria-hidden />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-charcoal text-white transition-transform lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label={`${panelLabel} navigation`}
      >
        <div className="flex items-center justify-between bg-white px-4 py-3">
          <Logo className="h-9" />
          <button onClick={onClose} className="rounded p-2 text-charcoal lg:hidden" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-5 pb-2 pt-4 text-xs text-white/60">{panelLabel} - Radhe Enterprise</div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {links.map(({ to, label, icon: Icon, soon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${
                  isActive ? "bg-brand text-white" : "text-white/80 hover:bg-charcoal-soft"
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              <span className="flex-1 truncate">{label}</span>
              {soon && <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/60">Soon</span>}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <p className="truncate text-sm font-semibold">{user?.name}</p>
          <p className="mb-3 truncate text-xs text-white/60">{user?.email}</p>
          <button
            onClick={onLogout}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-charcoal-soft px-3 text-sm hover:bg-white/10"
          >
            <LogOut className="h-4 w-4" aria-hidden /> Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
