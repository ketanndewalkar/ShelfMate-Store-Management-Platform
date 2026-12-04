import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import {
  BrandLogo,
  DarkArrowButton,
  PastelIconBadge,
  Reveal,
  StarRow,
} from "../components/ShelfMateUI";
import useAuthStore from "../store/authStore";

const storeDirectoryPreview = [
  { code: "AM", name: "Aurora Market", score: "4.8", count: "24", bg: "bg-[#EEF0FF] text-[#6E61F6]" },
  { code: "VC", name: "Velvet Corner", score: "4.6", count: "18", bg: "bg-[#FFF4E5] text-[#D97706]" },
  { code: "NB", name: "Northside Books", score: "4.5", count: "15", bg: "bg-[#E8FAEF] text-[#15803D]" },
  { code: "LM", name: "Loom & Meadow", score: "4.3", count: "11", bg: "bg-[#FDF2F8] text-[#DB2777]" },
  { code: "OC", name: "Oakcraft Goods", score: "4.2", count: "9", bg: "bg-[#EDF7FD] text-[#0284C7]" },
];

const faqItems = [
  {
    question: "How do I create an account and rate a store?",
    answer:
      "Register with your name, email, address, and password. Once signed in, search stores by name or address, select a store, and submit a 1 to 5 star rating with an optional comment.",
  },
  {
    question: "Can I update a rating after submitting it?",
    answer:
      "Yes. Each user can submit one rating per store and click Modify Rating at any time to update both the star score and comment.",
  },
  {
    question: "What can Store Owners see on their dashboard?",
    answer:
      "Store Owners can view their assigned storefront details, live average rating out of 5, total rating count, and all customer ratings received.",
  },
  {
    question: "What controls do System Administrators have?",
    answer:
      "System Administrators can add new users and stores, filter users by role, search across name, email, or address, sort table columns, and inspect user details.",
  },
  {
    question: "Can I change my password after signing in?",
    answer:
      "Yes. Any authenticated user can update their password securely from the Change Password page inside the workspace.",
  },
];

const Landing = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.authUser);

  const [heroEmail, setHeroEmail] = useState("");
  const [footerEmail, setFooterEmail] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [activeShowcase, setActiveShowcase] = useState(0);

  const dashboardPath =
    user?.role === "SYSTEM_ADMINISTRATOR"
      ? "/admin-dashboard"
      : user?.role === "STORE_OWNER"
      ? "/owner-dashboard"
      : "/dashboard";

  const handleEmailStart = (emailValue) => {
    if (user) {
      navigate(dashboardPath);
      return;
    }
    const clean = emailValue.trim();
    navigate(clean ? `/register?email=${encodeURIComponent(clean)}` : "/register");
  };

  const showcaseHighlights = [
    {
      title: "Search Stores by Name or Address",
      desc: "Quickly locate registered stores and inspect their current average score and rating count.",
      bg: "bg-[#7C60E6]",
    },
    {
      title: "Submit & Modify 1–5 Star Ratings",
      desc: "Rate any store with an optional written comment and update your review whenever you want.",
      bg: "bg-[#F5C03E]",
    },
    {
      title: "Owner & Admin Dashboards",
      desc: "Store owners track customer ratings while administrators manage users, stores, and roles.",
      bg: "bg-[#43C6EE]",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#111318] overflow-x-hidden">
      {/* 1. HERO + FLOATING NAVBAR WITH PASTEL AURORA */}
      <section className="shelfmate-hero-aura relative pb-12 sm:pb-16">
        <NavBar variant="floating" />

        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 text-center">
          <h1 className="animate-shelfmate-in max-w-3xl mx-auto text-[36px] sm:text-[46px] md:text-[52px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111318]">
            Discover Stores &amp; Share Trusted Ratings in One Dashboard
          </h1>

          <p className="animate-shelfmate-in-delay-1 max-w-xl mx-auto mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-[#6B7280]">
            Search storefronts by name or address, submit or update 1–5 star ratings, and manage users and stores across role-based ShelfMate workspaces.
          </p>

          {/* Pill email / CTA input bar matching hero */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleEmailStart(heroEmail);
            }}
            className="animate-shelfmate-in-delay-2 mt-7 max-w-[430px] mx-auto flex items-center bg-white rounded-full p-1.5 border border-[#E7E7F2] shadow-[0_14px_34px_-12px_rgba(110,97,246,0.22)] focus-within:border-[#6E61F6] focus-within:ring-4 focus-within:ring-[#6E61F6]/10 transition-all"
          >
            <input
              type="email"
              value={heroEmail}
              onChange={(e) => setHeroEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 bg-transparent px-4 py-2 text-[13px] text-[#111318] placeholder:text-[#9CA3AF] outline-none min-w-0"
            />
            <DarkArrowButton type="submit">
              {user ? "Open Dashboard" : "Get Started"}
            </DarkArrowButton>
          </form>

          {/* Hero Dashboard Preview Mockup reflecting actual ShelfMate UI */}
          <div className="animate-shelfmate-in-delay-3 mt-11 sm:mt-14 max-w-[980px] mx-auto relative">
            <div className="rounded-[24px] bg-white border border-[#EAEAF4] shadow-[0_32px_70px_-24px_rgba(110,97,246,0.24)] overflow-hidden text-left">
              <div className="grid grid-cols-1 md:grid-cols-[190px_1fr]">
                {/* Mockup Sidebar */}
                <div className="hidden md:flex flex-col justify-between bg-[#FAFAFD] border-r border-[#ECECF5] p-4">
                  <div>
                    <div className="px-2 pb-5">
                      <BrandLogo to={null} size="sm" />
                    </div>
                    <div className="space-y-1 text-[12px] font-medium">
                      <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#6E61F6] text-white shadow-[0_6px_14px_-4px_rgba(110,97,246,0.45)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                        <span className="truncate">Explore Stores</span>
                      </div>
                      {["User Ratings", "Owner View", "Admin Users", "Admin Stores"].map(
                        (item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#6B7280]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB] shrink-0" />
                            <span className="truncate">{item}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-[#ECECF5] space-y-1 text-[11px] text-[#8E95A5]">
                    <div className="px-3 py-1.5">Change Password</div>
                    <div className="px-3 py-1.5">Logout</div>
                  </div>
                </div>

                {/* Mockup Main Area */}
                <div className="p-4 sm:p-6 bg-white min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="min-w-0">
                      <p className="text-[14px] sm:text-[15px] font-semibold text-[#111318] truncate">
                        Welcome Back to ShelfMate
                      </p>
                      <p className="text-[11px] text-[#8E95A5] truncate">
                        Search stores, inspect ratings, and manage your account
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1EFFF] text-[#6E61F6] text-[10px] font-semibold px-2.5 py-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6E61F6] animate-pulse" />
                        Live Ratings
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#F1EFFF] text-[#6E61F6] text-[11px] font-bold flex items-center justify-center">
                        S
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_210px] gap-4">
                    <div className="space-y-4 min-w-0">
                      {/* 3 KPI Tiles matching actual dashboard metrics */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-xl border border-[#ECECF5] p-3 bg-white overflow-hidden">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <PastelIconBadge variant="purple" size="md">
                              <span className="text-xs font-bold">#</span>
                            </PastelIconBadge>
                            <div className="min-w-0">
                              <p className="text-[10px] text-[#8E95A5] truncate">Directory</p>
                              <p className="text-[13px] font-bold text-[#111318] truncate">
                                Store Search
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-xl border border-[#ECECF5] p-3 bg-white overflow-hidden">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <PastelIconBadge variant="amber" size="md">
                              <span className="text-sm font-bold">★</span>
                            </PastelIconBadge>
                            <div className="min-w-0">
                              <p className="text-[10px] text-[#8E95A5] truncate">Ratings</p>
                              <p className="text-[13px] font-bold text-[#111318] truncate">
                                1–5 Stars
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-xl border border-[#ECECF5] p-3 bg-white overflow-hidden">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <PastelIconBadge variant="green" size="md">
                              <span className="text-xs font-bold">✓</span>
                            </PastelIconBadge>
                            <div className="min-w-0">
                              <p className="text-[10px] text-[#8E95A5] truncate">Access</p>
                              <p className="text-[13px] font-bold text-[#111318] truncate">
                                3 Roles
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Selected Store & Rating Preview Card */}
                      <div className="rounded-xl border border-[#ECECF5] p-3.5 sm:p-4 bg-[#FAFAFD]">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[#111318] truncate">
                              Aurora Market
                            </p>
                            <p className="text-[10.5px] text-[#6B7280] truncate">
                              142 Market Street · contact@auroramarket.com
                            </p>
                          </div>
                          <span className="rounded-full bg-[#6E61F6] text-white text-[10px] font-semibold px-3 py-1 shrink-0">
                            Rate this Store
                          </span>
                        </div>

                        <div className="rounded-lg bg-white border border-[#ECECF5] p-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-7 h-7 rounded-full bg-[#F1EFFF] text-[#6E61F6] text-[10px] font-bold flex items-center justify-center shrink-0">
                              J
                            </span>
                            <div className="min-w-0">
                              <p className="text-[11px] font-semibold text-[#111318] truncate">
                                Customer Review
                              </p>
                              <p className="text-[10px] text-[#6B7280] truncate">
                                Helpful staff and clean shelves throughout.
                              </p>
                            </div>
                          </div>
                          <div className="shrink-0">
                            <StarRow rating={5} size="sm" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Store Directory Right Column */}
                    <div className="rounded-xl border border-[#ECECF5] p-3.5 bg-white min-w-0">
                      <p className="text-[11px] font-semibold text-[#111318] mb-3">
                        Store Ratings
                      </p>
                      <div className="space-y-2.5">
                        {storeDirectoryPreview.map((store) => (
                          <div
                            key={store.name}
                            className="flex items-center justify-between gap-2 text-[11px]"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-6 h-6 rounded-full text-[9px] font-bold flex items-center justify-center shrink-0 ${store.bg}`}
                              >
                                {store.code}
                              </span>
                              <span className="text-[#374151] font-medium truncate">
                                {store.name}
                              </span>
                            </div>
                            <span className="font-semibold text-[#111318] shrink-0">
                              {store.score} ★
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Soft bottom fade to integrate dashboard cleanly */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/75 to-transparent" />
          </div>
        </div>
      </section>

      {/* 2. 3-COLUMN REAL CAPABILITY HIGHLIGHTS */}
      <Reveal className="max-w-[1040px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] text-[#111318]">
                1–5
              </span>
              <span className="text-[#F5B700] text-2xl">★</span>
            </div>
            <p className="mt-2 text-[12px] sm:text-[13px] leading-[1.55] text-[#6B7280] max-w-[260px]">
              Submit one verified star rating and optional comment per store, and modify it anytime.
            </p>
          </div>

          <div>
            <div className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] text-[#111318]">
              3 Roles
            </div>
            <p className="mt-2 text-[12px] sm:text-[13px] leading-[1.55] text-[#6B7280] max-w-[260px]">
              Dedicated views for Users, Store Owners, and System Administrators with protected routes.
            </p>
          </div>

          <div>
            <div className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] text-[#111318]">
              Live Avg
            </div>
            <p className="mt-2 text-[12px] sm:text-[13px] leading-[1.55] text-[#6B7280] max-w-[260px]">
              Store average ratings and review counts update immediately after every submission or edit.
            </p>
          </div>
        </div>
      </Reveal>

      {/* 3. FEATURES SECTION (ONLY REAL FEATURES) */}
      <section id="features" className="max-w-[1120px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <Reveal className="text-center max-w-xl mx-auto">
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.025em] text-[#111318]">
            ShelfMate Features
          </h2>
          <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.6] text-[#6B7280]">
            Every capability available in the ShelfMate platform—designed for fast store discovery, transparent ratings, and clean administration.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Search by Name or Address */}
          <Reveal delay={40}>
            <div className="shelfmate-card shelfmate-hover-card rounded-[20px] p-5 h-full">
            <div className="h-[175px] rounded-2xl bg-gradient-to-br from-[#F4F3FF] via-[#E9E7FF] to-[#FAFAFD] p-4 flex items-center justify-center overflow-hidden">
              <div className="w-full bg-white rounded-xl border border-[#ECECF5] shadow-sm p-3.5 text-[11px]">
                <div className="rounded-lg bg-[#F7F8FC] border border-[#E5E7F0] px-2.5 py-1.5 text-[#8E95A5] mb-2.5">
                  Search by name or address
                </div>
                <div className="space-y-1.5 text-[#4B5563]">
                  <div className="flex items-center justify-between rounded-lg bg-[#F1EFFF] px-2.5 py-1.5">
                    <span className="font-semibold text-[#111318]">Aurora Market</span>
                    <span className="text-[#6E61F6] font-semibold">4.8 ★</span>
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-1">
                    <span>Velvet Corner</span>
                    <span className="text-[#6B7280]">4.6 ★</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em] text-[#111318]">
              Store Search &amp; Directory
            </h3>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#6B7280]">
              Filter stores in real time by store name or street address and view their contact details and ratings.
            </p>
          </div>
          </Reveal>

          {/* Card 2: Submit & Modify Ratings */}
          <Reveal delay={110}>
            <div className="shelfmate-card shelfmate-hover-card rounded-[20px] p-5 h-full">
            <div className="h-[175px] rounded-2xl bg-gradient-to-br from-[#FDF2FF] via-[#F7EAFF] to-[#FFF7FC] p-4 flex items-center justify-center overflow-hidden">
              <div className="w-full max-w-[230px] bg-white rounded-xl border border-[#ECECF5] shadow-sm p-3.5 text-[11px]">
                <p className="font-semibold text-[#111318] mb-2">Rate this Store</p>
                <div className="mb-2.5">
                  <StarRow rating={5} size="md" />
                </div>
                <div className="rounded-lg bg-[#F7F8FC] border border-[#ECECF5] px-2.5 py-2 text-[#6B7280] text-[10px]">
                  Optional comment up to 400 chars...
                </div>
                <div className="mt-2.5 rounded-full bg-[#6E61F6] text-white text-center py-1 text-[10px] font-semibold">
                  Submit or Modify Rating
                </div>
              </div>
            </div>
            <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em] text-[#111318]">
              Verified Star Ratings
            </h3>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#6B7280]">
              Submit a 1–5 star score with an optional comment and modify your existing store rating anytime.
            </p>
          </div>
          </Reveal>

          {/* Card 3: Role-Based Dashboards */}
          <Reveal delay={180}>
            <div className="shelfmate-card shelfmate-hover-card rounded-[20px] p-5 h-full">
            <div className="h-[175px] rounded-2xl bg-gradient-to-br from-[#ECFAF4] via-[#F3FCEB] to-[#EDF7FD] p-4 flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-white rounded-xl border border-[#ECECF5] shadow-sm p-4 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-2.5 w-full text-center">
                  <div className="rounded-lg bg-[#E8FAEF] p-2.5">
                    <span className="block w-3 h-3 rounded-full bg-[#16A34A] mx-auto mb-1.5" />
                    <span className="text-[10px] font-semibold text-[#111318]">Users</span>
                  </div>
                  <div className="rounded-lg bg-[#FFF4E5] p-2.5">
                    <span className="block w-3 h-3 rounded-full bg-[#F59E0B] mx-auto mb-1.5" />
                    <span className="text-[10px] font-semibold text-[#111318]">Owners</span>
                  </div>
                  <div className="rounded-lg bg-[#F1EFFF] p-2.5">
                    <span className="block w-3 h-3 rounded-full bg-[#6E61F6] mx-auto mb-1.5" />
                    <span className="text-[10px] font-semibold text-[#111318]">Admins</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em] text-[#111318]">
              Role-Based Dashboards
            </h3>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#6B7280]">
              Protected routes automatically take Members, Store Owners, and Administrators to their dedicated dashboard.
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 4. WHAT SHELFMATE DOES FOR YOU SPOTLIGHT CARD */}
      <section id="about" className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Reveal>
        <div className="shelfmate-card rounded-[28px] p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left Butter-Yellow Mockup Frame showing real rating flow */}
            <div className="rounded-[22px] bg-[#FCECA8] p-6 sm:p-8 relative overflow-hidden">
              <div className="bg-white rounded-2xl border border-[#ECECF5] shadow-[0_18px_40px_-14px_rgba(17,19,24,0.14)] p-5 space-y-4">
                <p className="text-[12px] font-semibold text-[#111318]">
                  Store Rating Feed
                </p>

                <div
                  className={`flex items-center justify-between rounded-xl p-2 -mx-2 transition-all duration-300 ${
                    activeShowcase === 0 ? "bg-[#F7F6FF] ring-1 ring-[#D9D4FF]" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#F1EFFF] text-[#6E61F6] text-xs font-bold flex items-center justify-center">
                      A
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-[#111318]">
                        Aurora Market
                      </p>
                      <p className="text-[10px] text-[#8E95A5]">
                        Rated by Member
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[12px] font-bold text-[#111318]">5.0 ★</p>
                    <p className="text-[10px] text-[#6E61F6]">Modify Rating</p>
                  </div>
                </div>

                {/* Floating Overlap Average Score Card */}
                <div
                  className={`-ml-3 sm:-ml-6 bg-white rounded-xl border shadow-[0_14px_30px_-8px_rgba(17,19,24,0.14)] px-4 py-3 flex items-center justify-between transition-all duration-300 ${
                    activeShowcase === 1
                      ? "border-[#6E61F6] scale-[1.02]"
                      : "border-[#ECECF5]"
                  }`}
                >
                  <div>
                    <p className="text-[10px] text-[#8E95A5]">Average Rating</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[20px] font-bold text-[#111318]">
                        4.8
                      </span>
                      <span className="text-[10px] font-semibold text-[#6E61F6] bg-[#F1EFFF] px-2 py-0.5 rounded-full">
                        out of 5
                      </span>
                    </div>
                  </div>
                  <StarRow rating={5} size="sm" />
                </div>

                <div
                  className={`flex items-center justify-between pt-1 rounded-xl p-2 -mx-2 transition-all duration-300 ${
                    activeShowcase === 2 ? "bg-[#F7F6FF] ring-1 ring-[#D9D4FF]" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#E8FAEF] text-[#15803D] text-xs font-bold flex items-center justify-center">
                      V
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-[#111318]">
                        Velvet Corner
                      </p>
                      <p className="text-[10px] text-[#8E95A5]">
                        Comment included
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[12px] font-bold text-[#111318]">4.6 ★</p>
                    <p className="text-[10px] text-[#8E95A5]">18 ratings</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text + Circular Pastel Icons */}
            <div>
              <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-[#111318]">
                How ShelfMate works for you
              </h2>
              <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.6] text-[#6B7280]">
                From searching stores and updating ratings to reviewing customer feedback and managing user accounts, every workflow stays simple.
              </p>

              <div className="mt-7 space-y-5">
                {showcaseHighlights.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveShowcase(idx)}
                    className={`w-full text-left flex items-start gap-4 p-2.5 rounded-2xl transition-colors cursor-pointer ${
                      activeShowcase === idx ? "bg-[#F7F8FC]" : "hover:bg-[#FAFAFD]"
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-full ${item.bg} text-white flex items-center justify-center shrink-0 shadow-sm`}
                    >
                      <span className="text-sm font-bold">{idx + 1}</span>
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#111318]">
                        {item.title}
                      </h3>
                      <p className="text-[12.5px] leading-[1.55] text-[#6B7280] mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between">
                <DarkArrowButton
                  onClick={() => navigate(user ? dashboardPath : "/register")}
                >
                  {user ? "Go to Dashboard" : "Get Started"}
                </DarkArrowButton>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveShowcase((prev) =>
                        prev === 0 ? showcaseHighlights.length - 1 : prev - 1
                      )
                    }
                    className="w-8 h-8 rounded-full border border-[#ECECF5] bg-white text-[#6B7280] hover:text-[#111318] flex items-center justify-center cursor-pointer"
                    aria-label="Previous highlight"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveShowcase((prev) => (prev + 1) % showcaseHighlights.length)
                    }
                    className="w-8 h-8 rounded-full border border-[#ECECF5] bg-white text-[#6B7280] hover:text-[#111318] flex items-center justify-center cursor-pointer"
                    aria-label="Next highlight"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* 5. BUILT FOR EVERY ROLE (REPLACES NON-EXISTENT INTEGRATIONS & PRICING) */}
      <section id="roles" className="max-w-[1120px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-[#111318]">
              Built for every ShelfMate role
            </h2>
            <p className="mt-2 text-[13px] sm:text-[14px] text-[#6B7280]">
              Three dedicated workspaces powered by secure authentication and real-time database updates.
            </p>
          </div>
          <DarkArrowButton
            onClick={() => navigate(user ? dashboardPath : "/login")}
          >
            {user ? "Open Workspace" : "Sign In"}
          </DarkArrowButton>
        </div>
        </Reveal>

        {/* 3 Pastel Role Tiles matching reference aesthetic */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <Reveal delay={40}>
          <div className="shelfmate-hover-card rounded-[18px] bg-[#FFF5EB] border border-[#FCE8D2] p-6 h-full">
            <span className="w-9 h-9 rounded-xl bg-white/80 text-[#E38D24] flex items-center justify-center text-base font-bold shadow-xs">
              ★
            </span>
            <h3 className="mt-4 text-[17px] font-semibold text-[#111318] leading-snug">
              Users: Search, view &amp; rate stores
            </h3>
            <p className="mt-2 text-[12.5px] leading-[1.55] text-[#6B7280]">
              Browse all stores, read existing reviews, and submit or modify your 1–5 star rating.
            </p>
          </div>
          </Reveal>

          <Reveal delay={110}>
          <div className="shelfmate-hover-card rounded-[18px] bg-[#EDF7FD] border border-[#D8EEFA] p-6 h-full">
            <span className="w-9 h-9 rounded-xl bg-white/80 text-[#2F8FD8] flex items-center justify-center text-base font-bold shadow-xs">
              ◷
            </span>
            <h3 className="mt-4 text-[17px] font-semibold text-[#111318] leading-snug">
              Store Owners: Track average &amp; reviews
            </h3>
            <p className="mt-2 text-[12.5px] leading-[1.55] text-[#6B7280]">
              Inspect your storefront average score, total rating count, and individual customer ratings.
            </p>
          </div>
          </Reveal>

          <Reveal delay={180}>
          <div className="shelfmate-hover-card rounded-[18px] bg-[#F4EEFD] border border-[#E7DCFB] p-6 h-full">
            <span className="w-9 h-9 rounded-xl bg-white/80 text-[#7C60E6] flex items-center justify-center text-base font-bold shadow-xs">
              ▤
            </span>
            <h3 className="mt-4 text-[17px] font-semibold text-[#111318] leading-snug">
              Admins: Manage users &amp; stores
            </h3>
            <p className="mt-2 text-[12.5px] leading-[1.55] text-[#6B7280]">
              Add users and stores, filter by role, sort columns, and view user details and owner averages.
            </p>
          </div>
          </Reveal>
        </div>

        {/* 2 Real Feature Preview Cards */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Lilac Card: Owner Dashboard Preview */}
          <Reveal delay={60}>
          <div className="shelfmate-hover-card rounded-[22px] bg-[#F4EEFD] border border-[#EAE0FC] p-6 sm:p-8 flex flex-col gap-4 h-full">
            <div className="bg-white rounded-2xl border border-[#ECECF5] shadow-sm p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-semibold text-[#111318]">
                  Store Owner Overview
                </span>
                <span className="rounded-full bg-[#E8FAEF] text-[#15803D] text-[10px] font-semibold px-2.5 py-0.5">
                  STORE_OWNER
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="rounded-xl bg-[#FAFAFD] border border-[#ECECF5] p-3">
                  <p className="text-[10px] text-[#8E95A5]">Average Rating</p>
                  <p className="text-[22px] font-bold text-[#111318] mt-0.5">
                    4.8 <span className="text-[#F5B700] text-base">★</span>
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAFAFD] border border-[#ECECF5] p-3">
                  <p className="text-[10px] text-[#8E95A5]">Total Ratings</p>
                  <p className="text-[22px] font-bold text-[#111318] mt-0.5">24</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#ECECF5] shadow-sm p-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-semibold text-[#111318]">
                  Customer Feedback List
                </span>
                <span className="text-[10px] text-[#8E95A5]">Sorted by rating</span>
              </div>
              <div className="space-y-2 text-[11px]">
                <div className="flex items-center justify-between py-1.5 border-b border-[#F3F4F8]">
                  <span className="font-medium text-[#111318]">Alex Carter</span>
                  <StarRow rating={5} size="sm" />
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="font-medium text-[#111318]">Priya Nair</span>
                  <StarRow rating={4} size="sm" />
                </div>
              </div>
            </div>
          </div>
          </Reveal>

          {/* Right Butter-Yellow Card: Admin Users & Stores Table Preview */}
          <Reveal delay={140}>
          <div className="shelfmate-hover-card rounded-[22px] bg-[#FCECA8] border border-[#F5E08A] p-5 sm:p-8 flex items-center h-full">
            <div className="w-full bg-white rounded-2xl border border-[#ECECF5] shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-[125px_1fr]">
                <div className="hidden sm:flex bg-[#FAFAFD] border-r border-[#ECECF5] p-3 flex-col justify-between">
                  <div className="space-y-1 text-[10px]">
                    <div className="font-bold text-[#111318] px-2 pb-2">ShelfMate</div>
                    <div className="px-2 py-1.5 rounded-md bg-[#6E61F6] text-white font-medium">
                      Users
                    </div>
                    <div className="px-2 py-1.5 text-[#6B7280]">Stores</div>
                    <div className="px-2 py-1.5 text-[#6B7280]">Password</div>
                  </div>
                  <div className="mt-4 rounded-xl bg-[#6E61F6] p-2.5 text-white text-center">
                    <p className="text-[10px] font-semibold">Admin Controls</p>
                    <p className="text-[9px] text-white/80 mt-0.5">Add &amp; Sort</p>
                  </div>
                </div>

                <div className="p-4 text-[10px] min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-semibold text-[12px] text-[#111318]">
                      Admin Directory
                    </span>
                    <span className="rounded-full bg-[#F7F8FC] border border-[#ECECF5] px-2.5 py-1 text-[#8E95A5] shrink-0">
                      Filter by role
                    </span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { name: "Aurora Market", role: "Store", rating: "4.8 ★" },
                      { name: "Samira Patel", role: "Owner", rating: "4.8 ★" },
                      { name: "Liam Chen", role: "User", rating: "—" },
                      { name: "Nadia Ross", role: "Admin", rating: "—" },
                      { name: "Velvet Corner", role: "Store", rating: "4.6 ★" },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between gap-2 py-1.5 border-b border-[#F3F4F8] last:border-0"
                      >
                        <span className="font-medium text-[#111318] truncate min-w-0">
                          {row.name}
                        </span>
                        <span className="text-[#8E95A5] shrink-0">{row.role}</span>
                        <span className="font-semibold text-[#6E61F6] shrink-0">
                          {row.rating}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section id="faq" className="max-w-[1060px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <Reveal>
        <div className="shelfmate-card rounded-[28px] p-6 sm:p-10 md:p-12">
          <div className="text-center max-w-lg mx-auto">
            <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-[#111318]">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-[13px] sm:text-[14px] text-[#6B7280]">
              Quick answers about accounts, store ratings, owner dashboards, and admin controls on ShelfMate.
            </p>
            <div className="mt-6 flex items-center justify-center gap-5">
              <DarkArrowButton
                onClick={() => navigate(user ? dashboardPath : "/register")}
              >
                {user ? "Open Dashboard" : "Create Account"}
              </DarkArrowButton>
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-[13px] font-medium text-[#4B5563] hover:text-[#111318] transition-colors cursor-pointer"
              >
                Sign In
              </button>
            </div>
          </div>

          <div className="mt-9 max-w-2xl mx-auto space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#F7F8FC] border-[#E7E8F3]"
                      : "bg-white border-[#ECECF5] hover:border-[#DCDCEB]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[14px] font-semibold text-[#111318]">
                      {item.question}
                    </span>
                    <span
                      className={`text-[#6B7280] text-lg font-medium shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-[#6E61F6]" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-4 text-[13px] leading-[1.6] text-[#6B7280]">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </Reveal>
      </section>

      {/* 7. DARK PRE-FOOTER CTA + DARK FOOTER WITH SHELFMATE WATERMARK */}
      <footer className="bg-[#0A0D12] text-white relative overflow-hidden">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-14 pb-10 relative z-10">
          {/* Top CTA Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-[#1D222D]">
            <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.025em] max-w-md leading-tight">
              Create an account and start rating stores on ShelfMate
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleEmailStart(footerEmail);
              }}
              className="w-full md:w-[390px] flex items-center bg-white rounded-full p-1.5"
            >
              <input
                type="email"
                value={footerEmail}
                onChange={(e) => setFooterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-transparent px-4 py-2 text-[13px] text-[#111318] placeholder:text-[#9CA3AF] outline-none min-w-0"
              />
              <DarkArrowButton type="submit">
                {user ? "Dashboard" : "Get Started"}
              </DarkArrowButton>
            </form>
          </div>

          {/* Middle Links Grid (real routes & sections only) */}
          <div className="py-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <BrandLogo dark to="/" />
              <p className="mt-4 text-[12px] leading-[1.6] text-[#8D94A5] max-w-[220px]">
                Store discovery, 1–5 star ratings, owner insights, and directory management in one ShelfMate workspace.
              </p>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-white mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-[12.5px] text-[#8D94A5]">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#roles" className="hover:text-white transition-colors">
                    Roles
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-white mb-4">
                Account
              </h3>
              <ul className="space-y-2.5 text-[12.5px] text-[#8D94A5]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/register")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Create Account
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate(user ? dashboardPath : "/login")}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Workspace
                  </button>
                </li>
                {user && (
                  <li>
                    <button
                      type="button"
                      onClick={() => navigate("/change-password")}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Change Password
                    </button>
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-white mb-4">
                Dashboards
              </h3>
              <ul className="space-y-2.5 text-[12.5px] text-[#8D94A5]">
                <li>Store Directory &amp; Ratings</li>
                <li>Store Owner Insights</li>
                <li>Admin User &amp; Store Control</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#1D222D] text-center text-[12px] text-[#6B7280]">
            Copyright © {new Date().getFullYear()} ShelfMate. All rights reserved.
          </div>
        </div>

        {/* Faint Giant Watermark Wordmark matching attachment footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-2 text-center font-extrabold tracking-[-0.04em] text-[84px] sm:text-[140px] md:text-[190px] leading-none text-white/[0.03]"
        >
          ShelfMate
        </div>
      </footer>
    </div>
  );
};

export default Landing;
