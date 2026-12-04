import { NavLink, useLocation, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { BrandLogo } from "./ShelfMateUI";

const landingLinks = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#about" },
  { label: "Roles", href: "/#roles" },
  { label: "FAQ", href: "/#faq" },
];

const NavBar = ({ variant = "floating" }) => {
  const user = useAuthStore((state) => state.authUser);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const dashboardPath =
    user?.role === "SYSTEM_ADMINISTRATOR"
      ? "/admin-dashboard"
      : user?.role === "STORE_OWNER"
      ? "/owner-dashboard"
      : "/dashboard";

  const isLanding = location.pathname === "/";

  return (
    <header
      className={
        variant === "floating"
          ? "w-full pt-5 px-4 sm:px-6 relative z-30"
          : "w-full bg-white border-b border-[#ECECF5] px-4 sm:px-8 py-3 relative z-30"
      }
    >
      <nav
        className={
          variant === "floating"
            ? "max-w-[1120px] mx-auto shelfmate-pill-nav rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4"
            : "max-w-[1200px] mx-auto flex items-center justify-between gap-4"
        }
      >
        <BrandLogo to="/" />

        <div className="hidden md:flex items-center gap-7 text-[13px] font-medium">
          {isLanding && !user ? (
            landingLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[#4B5563] hover:text-[#111318] transition-colors"
              >
                {item.label}
              </a>
            ))
          ) : (
            <>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-[#6E61F6] font-semibold"
                    : "text-[#4B5563] hover:text-[#111318] transition-colors"
                }
              >
                Home
              </NavLink>
              {user ? (
                <>
                  <NavLink
                    to={dashboardPath}
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#6E61F6] font-semibold"
                        : "text-[#4B5563] hover:text-[#111318] transition-colors"
                    }
                  >
                    Dashboard
                  </NavLink>
                  <NavLink
                    to="/change-password"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#6E61F6] font-semibold"
                        : "text-[#4B5563] hover:text-[#111318] transition-colors"
                    }
                  >
                    Security
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#6E61F6] font-semibold"
                        : "text-[#4B5563] hover:text-[#111318] transition-colors"
                    }
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#6E61F6] font-semibold"
                        : "text-[#4B5563] hover:text-[#111318] transition-colors"
                    }
                  >
                    Register
                  </NavLink>
                </>
              )}
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <NavLink
                to={dashboardPath}
                className="shelfmate-press hidden sm:inline-flex items-center rounded-full bg-[#F1EFFF] text-[#6E61F6] hover:bg-[#E6E2FF] px-4 py-2 text-[13px] font-semibold"
              >
                Dashboard
              </NavLink>
              <button
                onClick={handleLogout}
                className="shelfmate-press rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] text-white px-5 py-2 text-[13px] font-medium shadow-[0_6px_16px_-4px_rgba(110,97,246,0.45)] hover:shadow-[0_10px_22px_-4px_rgba(110,97,246,0.55)] cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className="text-[13px] font-medium text-[#4B5563] hover:text-[#111318] px-2 transition-colors"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="shelfmate-press rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] text-white px-5 py-2 text-[13px] font-medium shadow-[0_6px_16px_-4px_rgba(110,97,246,0.45)] hover:shadow-[0_10px_22px_-4px_rgba(110,97,246,0.55)]"
              >
                Get Started
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
