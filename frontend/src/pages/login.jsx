import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import NavBar from "../components/NavBar";
import { BrandLogo, DarkArrowButton } from "../components/ShelfMateUI";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login({
        email,
        password,
      });

      const user = useAuthStore.getState().authUser;

      if (user.role === "SYSTEM_ADMINISTRATOR") {
        navigate("/admin-dashboard");
      } else if (user.role === "STORE_OWNER") {
        navigate("/owner-dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      const errors = error.response?.data?.errors;

      if (errors?.length) {
        setError(errors[0].message);
      } else {
        setError(error.response?.data?.message || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen shelfmate-hero-aura flex flex-col">
      <NavBar variant="floating" />

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
        <div className="animate-shelfmate-in w-full max-w-[440px] bg-white rounded-[24px] border border-[#ECECF5] shadow-[0_24px_60px_-16px_rgba(110,97,246,0.2)] p-7 sm:p-9">
          <div className="text-center">
            <div className="flex justify-center mb-5">
              <BrandLogo to="/" />
            </div>

            <h1 className="text-[26px] sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318]">
              Welcome back
            </h1>
            <p className="mt-2 text-[13.5px] text-[#6B7280]">
              Sign in to access your ShelfMate dashboard and ratings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label className="block text-[12.5px] font-medium text-[#374151] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl bg-[#F7F8FC] border border-[#E5E7F0] px-4 py-3 text-[14px] text-[#111318] placeholder:text-[#9CA3AF] outline-none focus:border-[#6E61F6] focus:bg-white focus:ring-4 focus:ring-[#6E61F6]/10 transition-all"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#374151] mb-1.5">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl bg-[#F7F8FC] border border-[#E5E7F0] px-4 py-3 text-[14px] text-[#111318] placeholder:text-[#9CA3AF] outline-none focus:border-[#6E61F6] focus:bg-white focus:ring-4 focus:ring-[#6E61F6]/10 transition-all"
              />
            </div>

            {error && (
              <div className="animate-shelfmate-modal rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 text-[13px] text-[#DC2626]">
                {error}
              </div>
            )}

            <div className="pt-2">
              <DarkArrowButton
                type="submit"
                disabled={loading}
                className="w-full !justify-between !py-2.5 !pl-6 !pr-2.5 text-[14px]"
              >
                {loading ? "Signing in..." : "Sign In to ShelfMate"}
              </DarkArrowButton>
            </div>
          </form>

          <div className="mt-7 pt-6 border-t border-[#F1F1F7] text-center space-y-2.5">
            <p className="text-[13px] text-[#6B7280]">
              Don&apos;t have an account yet?{" "}
              <Link
                to="/register"
                className="font-semibold text-[#6E61F6] hover:text-[#5B4EE2] transition-colors"
              >
                Create an account
              </Link>
            </p>
            <Link
              to="/"
              className="inline-block text-[12.5px] font-medium text-[#8E95A5] hover:text-[#111318] transition-colors"
            >
              ← Back to Home Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
