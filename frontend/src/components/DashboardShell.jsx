import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { BrandLogo } from "./ShelfMateUI";

/**
 * Shared light SaaS dashboard shell modeled directly after the reference mockup:
 * soft off-white sidebar with #6E61F6 active pill, top Welcome header, and crisp white cards.
 */
const DashboardShell = ({
  title,
  subtitle,
  navItems = [],
  activeNavKey,
  onSelectNav,
  headerActions,
  children,
}) => {
  const user = useAuthStore((state) => state.authUser);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const roleLabel =
    user?.role === "SYSTEM_ADMINISTRATOR"
      ? "Administrator"
      : user?.role === "STORE_OWNER"
      ? "Store Owner"
      : "Member";

  const dashboardPath =
    user?.role === "SYSTEM_ADMINISTRATOR"
      ? "/admin-dashboard"
      : user?.role === "STORE_OWNER"
      ? "/owner-dashboard"
      : "/dashboard";

  const defaultItems =
    navItems.length > 0
      ? navItems
      : [
          {
            key: "overview",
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
        ];

  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const SidebarContent = (
    <div className="flex flex-col h-full justify-between p-4">
      <div>
        <div className="px-2 pt-1 pb-6 flex items-center justify-between">
          <BrandLogo to="/" />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden text-[#6B7280] hover:text-[#111318] p-1"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
          Workspace
        </p>

        <div className="space-y-1">
          {defaultItems.map((item) => {
            const isActive = activeNavKey
              ? activeNavKey === item.key
              : item.to && location.pathname === item.to;

            const baseClasses = `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all cursor-pointer ${
              isActive
                ? "bg-[#6E61F6] text-white shadow-[0_8px_18px_-6px_rgba(110,97,246,0.55)]"
                : "text-[#6B7280] hover:bg-[#F2F2FA] hover:text-[#111318]"
            }`;

            if (item.onClick || onSelectNav) {
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    if (item.onClick) item.onClick();
                    else if (onSelectNav) onSelectNav(item.key);
                    setMobileMenuOpen(false);
                  }}
                  className={baseClasses}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            }

            return (
              <NavLink
                key={item.key}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={baseClasses}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="mt-6 pt-5 border-t border-[#ECECF5] space-y-1">
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Account
          </p>

          <NavLink
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-[#6B7280] hover:bg-[#F2F2FA] hover:text-[#111318] transition-all"
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 9.5L10 3.5l7 6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5.5 8.5V16.5h9V8.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Landing Page</span>
          </NavLink>

          <NavLink
            to="/change-password"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                isActive
                  ? "bg-[#6E61F6] text-white shadow-[0_8px_18px_-6px_rgba(110,97,246,0.55)]"
                  : "text-[#6B7280] hover:bg-[#F2F2FA] hover:text-[#111318]"
              }`
            }
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.8">
              <rect x="4" y="9" width="12" height="8" rx="2" />
              <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
            </svg>
            <span>Change Password</span>
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-[#6B7280] hover:bg-[#FEF2F2] hover:text-[#DC2626] transition-all cursor-pointer"
          >
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.8">
              <path d="M12.5 5.5L16.5 10l-4 4.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 10H8" strokeLinecap="round" />
              <path d="M8 3.5H5a1.5 1.5 0 0 0-1.5 1.5v10A1.5 1.5 0 0 0 5 16.5h3" strokeLinecap="round" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#6E61F6] to-[#8C7BFF] p-4 text-white shadow-[0_12px_28px_-10px_rgba(110,97,246,0.55)]">
        <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center mb-3 text-sm font-bold">
          {user?.name?.charAt(0)?.toUpperCase() || "S"}
        </div>
        <p className="text-[13px] font-semibold leading-snug truncate">
          {user?.name || "ShelfMate User"}
        </p>
        <p className="text-[11px] text-white/80 mt-0.5">{roleLabel}</p>
        <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-white/90">
          <span>ShelfMate Workspace</span>
          <span className="px-2 py-0.5 rounded-full bg-white/20 font-medium">
            Active
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#111318] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[248px] shrink-0 bg-[#FAFAFD] border-r border-[#ECECF5] sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#111318]/30 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-[260px] bg-[#FAFAFD] h-full border-r border-[#ECECF5] shadow-xl">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white/90 backdrop-blur-md border-b border-[#ECECF5] px-5 sm:px-8 py-4 sticky top-0 z-20">
          <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden w-9 h-9 rounded-xl border border-[#ECECF5] bg-white flex items-center justify-center text-[#4B5563]"
                aria-label="Open menu"
              >
                <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13" strokeLinecap="round" />
                </svg>
              </button>
              <div className="min-w-0">
                <h1 className="text-[18px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#111318] truncate">
                  {title || `Welcome Back, ${user?.name || "User"}`}
                </h1>
                <p className="text-[12px] sm:text-[13px] text-[#6B7280] truncate">
                  {subtitle || todayFormatted}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {headerActions}
              <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-[#ECECF5]">
                <div className="w-9 h-9 rounded-full bg-[#F1EFFF] border border-[#D9D4FF] text-[#6E61F6] font-semibold text-sm flex items-center justify-center">
                  {user?.name?.charAt(0)?.toUpperCase() || "S"}
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[13px] font-semibold text-[#111318] max-w-[120px] truncate">
                    {user?.name}
                  </p>
                  <p className="text-[11px] text-[#8E95A5]">{roleLabel}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-5 sm:px-8 py-6 sm:py-8">
          <div className="max-w-[1280px] mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default DashboardShell;
