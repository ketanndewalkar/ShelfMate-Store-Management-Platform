import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../utils/api";
import NavBar from "../components/NavBar";
import { BrandLogo, DarkArrowButton } from "../components/ShelfMateUI";

const Register = () => {
  const [searchParams] = useSearchParams();
  const initialEmail = searchParams.get("email") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState(initialEmail);
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", {
        name,
        email,
        address,
        password,
      });

      navigate("/login");
    } catch (error) {
      const errors = error.response?.data?.errors;

      if (errors?.length) {
        setError(errors[0].message);
      } else {
        setError(error.response?.data?.message || "Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen shelfmate-hero-aura flex flex-col">
      <NavBar variant="floating" />

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10">
        <div className="animate-shelfmate-in w-full max-w-[460px] bg-white rounded-[24px] border border-[#ECECF5] shadow-[0_24px_60px_-16px_rgba(110,97,246,0.2)] p-7 sm:p-9">
          <div className="text-center">
            <div className="flex justify-center mb-5">
              <BrandLogo to="/" />
            </div>

            <h1 className="text-[26px] sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318]">
              Create your account
            </h1>
            <p className="mt-2 text-[13.5px] text-[#6B7280]">
              Join ShelfMate to discover stores and share verified ratings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label className="block text-[12.5px] font-medium text-[#374151] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Jane Cooper"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl bg-[#F7F8FC] border border-[#E5E7F0] px-4 py-3 text-[14px] text-[#111318] placeholder:text-[#9CA3AF] outline-none focus:border-[#6E61F6] focus:bg-white focus:ring-4 focus:ring-[#6E61F6]/10 transition-all"
              />
            </div>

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
                Address
              </label>
              <input
                type="text"
                placeholder="123 Market Street, City"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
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
                placeholder="8–16 characters, upper & lowercase"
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
                {loading ? "Creating account..." : "Create ShelfMate Account"}
              </DarkArrowButton>
            </div>
          </form>

          <div className="mt-7 pt-6 border-t border-[#F1F1F7] text-center space-y-2.5">
            <p className="text-[13px] text-[#6B7280]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#6E61F6] hover:text-[#5B4EE2] transition-colors"
              >
                Login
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

export default Register;
