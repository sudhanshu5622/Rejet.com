import { useAuth } from "../../context/AuthContext";
import ComingSoon from "../../components/common/ComingSoon";

export default function EmployeeDashboard() {
  const { user } = useAuth();
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-neutral-200 bg-white p-5">
        <h2 className="text-lg font-bold text-charcoal">Welcome, {user.name}</h2>
        <p className="text-sm text-ink">
          Permissions: {user.permissions.length ? user.permissions.join(", ") : "none assigned yet"}
        </p>
      </div>
      <ComingSoon title="My assigned components" phase="the repair tracking phase" />
    </div>
  );
}
