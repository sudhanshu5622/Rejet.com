import { LayoutDashboard, Inbox, Send, Wrench, Users, UserCog, BarChart3, Search, ScrollText, Settings } from "lucide-react";
import Sidebar from "./Sidebar";

// "soon" links point at pages that arrive in later phases; they are labelled so nobody is misled.
const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/inward", label: "All Inward", icon: Inbox, soon: true },
  { to: "/admin/outward", label: "All Outward", icon: Send, soon: true },
  { to: "/admin/repairs", label: "Repair Tracking", icon: Wrench, soon: true },
  { to: "/admin/assign", label: "Assign Work", icon: UserCog, soon: true },
  { to: "/admin/users", label: "Employees", icon: Users, soon: true },
  { to: "/admin/search", label: "Search", icon: Search, soon: true },
  { to: "/admin/reports", label: "Reports", icon: BarChart3, soon: true },
  { to: "/admin/activity", label: "Activity Logs", icon: ScrollText, soon: true },
  { to: "/admin/settings", label: "Settings", icon: Settings, soon: true },
];

export default function AdminSidebar(props) {
  return <Sidebar links={links} panelLabel="Admin Panel" {...props} />;
}
