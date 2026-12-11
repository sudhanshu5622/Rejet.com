import { LayoutDashboard, PackagePlus, Inbox, Wrench, Send, Search, History } from "lucide-react";
import Sidebar from "./Sidebar";
import { useAuth } from "../../context/AuthContext";

export default function EmployeeSidebar(props) {
  const { can } = useAuth();
  const links = [
    { to: "/employee/dashboard", label: "Dashboard", icon: LayoutDashboard },
    can("inward.create") && { to: "/employee/inward/new", label: "New Inward Entry", icon: PackagePlus, soon: true },
    { to: "/employee/inward", label: "Inward Records", icon: Inbox, soon: true },
    { to: "/employee/work", label: "My Repair Work", icon: Wrench, soon: true },
    { to: "/employee/outward", label: "Outward", icon: Send, soon: true },
    { to: "/employee/search", label: "Search", icon: Search, soon: true },
    { to: "/employee/history", label: "My Work History", icon: History, soon: true },
  ].filter(Boolean);
  return <Sidebar links={links} panelLabel="Employee Panel" {...props} />;
}
