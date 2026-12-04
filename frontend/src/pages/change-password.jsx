import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import DashboardShell from "../components/DashboardShell";
import { PastelIconBadge } from "../components/ShelfMateUI";
import useAuthStore from "../store/authStore";

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const user = useAuthStore((state) => state.authUser);

  const dashboardPath =
    user?.role === "SYSTEM_ADMINISTRATOR"
      ? "/admin-dashboard"
      : user?.role === "STORE_OWNER"
      ? "/owner-dashboard"
      : "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await api.patch("/auth/update-password", {
        oldPassword,
        newPassword,
      });

      setSuccess("Password updated successfully.");
      setOldPassword("");
      setNewPassword("");
      setTimeout(() => navigate(dashboardPath), 700);
    } catch (error) {
      const errors = error.response?.data?.errors;

      if (errors?.length) {
        setError(errors[0].message);
      } else {
        setError(error.response?.data?.message || "Password change failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell
      title="Account Security"
      subtitle="Update your ShelfMate password to keep your workspace secure."
      navItems={[
        {
          key: "dashboard",
          label: "Dashboard",
          to: dashboardPath,
          icon: (
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="6" height="6" rx="1.5" />
              <rect x="11" y="3" width="6" height="6" rx="1.5" />
              <rect x="3" y="11" width="6" height="6" rx="1.5" />
              <rect x="11" y="11" width="6" height="6" rx="1.5" />
            </svg>
          ),
        },
      ]}
    >
      <div className="max-w-lg mx-auto pt-4">
        <div className="animate-shelfmate-in shelfmate-card rounded-[24px] p-7 sm:p-9">
          <div className="flex items-center gap-4 mb-6">
            <PastelIconBadge variant="purple" size="lg">
              <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.8">
                <rect x="4" y="9" width="12" height="8" rx="2" />
                <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
              </svg>
            </PastelIconBadge>
            <div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111318]">
                Change Password
              </h2>
              <p className="text-[13px] text-[#6B7280] mt-0.5">
                Choose a strong password (8–16 chars with upper &amp; lowercase).
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[12.5px] font-medium text-[#374151] mb-1.5">
                Current Password
              </label>
              <input
                type="password"
                placeholder="Enter current password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
                className="w-full rounded-xl bg-[#F7F8FC] border border-[#E5E7F0] px-4 py-3 text-[14px] text-[#111318] placeholder:text-[#9CA3AF] outline-none focus:border-[#6E61F6] focus:bg-white focus:ring-4 focus:ring-[#6E61F6]/10 transition-all"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#374151] mb-1.5">
                New Password
              </label>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="w-full rounded-xl bg-[#F7F8FC] border border-[#E5E7F0] px-4 py-3 text-[14px] text-[#111318] placeholder:text-[#9CA3AF] outline-none focus:border-[#6E61F6] focus:bg-white focus:ring-4 focus:ring-[#6E61F6]/10 transition-all"
              />
            </div>

            {error && (
              <div className="animate-shelfmate-modal rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 text-[13px] text-[#DC2626]">
                {error}
              </div>
            )}

            {success && (
              <div className="animate-shelfmate-modal rounded-xl bg-[#E8FAEF] border border-[#BBF7D0] px-3.5 py-2.5 text-[13px] text-[#15803D]">
                {success}
              </div>
            )}

            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="shelfmate-press flex-1 rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] text-white py-3 text-[13.5px] font-semibold shadow-[0_10px_24px_-8px_rgba(110,97,246,0.55)] cursor-pointer disabled:opacity-60"
              >
                {loading ? "Updating..." : "Update Password"}
              </button>
              <button
                type="button"
                onClick={() => navigate(dashboardPath)}
                className="shelfmate-press rounded-full border border-[#E5E7F0] bg-white hover:bg-[#F7F8FC] text-[#4B5563] px-5 py-3 text-[13.5px] font-medium cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardShell>
  );
};

export default ChangePassword;
