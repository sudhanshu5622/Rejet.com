import { useAuth } from "../../context/AuthContext";
import ComingSoon from "../../components/common/ComingSoon";

export default function AdminDashboard() {
  const { user } = useAuth();
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-neutral-200 bg-white p-5">
        <h2 className="text-lg font-bold text-charcoal">Welcome, {user.name}</h2>
        <p className="text-sm text-ink">You are signed in as Administrator. Signed-in session verified with the server.</p>
      </div>
      <ComingSoon title="Live dashboard statistics" phase="the dashboard phase (after inward and repair data exist)" />
    </div>
  );
}
