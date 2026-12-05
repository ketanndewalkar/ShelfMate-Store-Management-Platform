import { useEffect, useState } from "react";
import DashboardShell from "../components/DashboardShell";
import { PastelIconBadge, StarRow } from "../components/ShelfMateUI";
import useStoreStore from "../store/storeStore";
import useRatingStore from "../store/ratingStore";
import useAuthStore from "../store/authStore";
import api from "../utils/api";

const monogramStyles = [
  "bg-[#F1EFFF] text-[#6E61F6]",
  "bg-[#FFF4E5] text-[#D97706]",
  "bg-[#E8FAEF] text-[#15803D]",
  "bg-[#EDF7FD] text-[#0284C7]",
  "bg-[#FDF2F8] text-[#DB2777]",
];

const Dashboard = () => {
  const stores = useStoreStore((state) => state.stores);
  const searchStores = useStoreStore((state) => state.searchStores);

  const ratings = useRatingStore((state) => state.ratings);
  const getRatings = useRatingStore((state) => state.getRatings);
  const addRating = useRatingStore((state) => state.addRating);
  const user = useAuthStore((state) => state.authUser);

  const [search, setSearch] = useState("");
  const [selectedStore, setSelectedStore] = useState(null);
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    searchStores("");
  }, [searchStores]);

  useEffect(() => {
    if (selectedStore) {
      getRatings(selectedStore.id);
    }
  }, [selectedStore, getRatings]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    searchStores(value);
  };

  const averageRating =
    ratings.length > 0
      ? ratings.reduce((sum, item) => sum + item.rating, 0) / ratings.length
      : 0;

  const userRating = ratings.find((item) => item.userId === user?.id);

  const totalPlatformAverage =
    stores.length > 0
      ? stores.reduce((sum, s) => sum + Number(s.rating || 0), 0) / stores.length
      : 0;

  const handleRating = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitting(true);

    try {
      if (userRating) {
        await api.put(`/rating/${userRating.id}`, {
          storeId: selectedStore.id,
          rating: Number(rating),
          comment,
        });
      } else {
        await addRating({
          storeId: selectedStore.id,
          rating: Number(rating),
          comment,
        });
      }

      await getRatings(selectedStore.id);
      await searchStores(search);

      setRating(5);
      setComment("");
      setShowRating(false);
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          error.response?.data?.errors?.[0]?.message ||
          "Could not save rating"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell
      title={`Welcome Back, ${user?.name || "Member"}`}
      subtitle="Browse stores on ShelfMate and share your verified ratings."
      navItems={[
        {
          key: "stores",
          label: "Explore Stores",
          to: "/dashboard",
          icon: (
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.8">
              <path d="M3.5 8.5L5 4h10l1.5 4.5a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-5 0Z" />
              <path d="M4.5 10.5V16h11v-5.5" />
            </svg>
          ),
        },
      ]}
    >
      {/* Top KPI Row matching reference dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="animate-shelfmate-in shelfmate-card shelfmate-hover-card rounded-[20px] p-5 flex items-center gap-4">
          <PastelIconBadge variant="purple" size="lg">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.8">
              <path d="M3.5 8.5L5 4h10l1.5 4.5a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-5 0Z" />
              <path d="M4.5 10.5V16h11v-5.5" />
            </svg>
          </PastelIconBadge>
          <div>
            <p className="text-[12px] font-medium text-[#8E95A5]">Listed Stores</p>
            <p className="text-[26px] font-bold tracking-[-0.02em] text-[#111318] leading-tight">
              {stores.length}
            </p>
          </div>
        </div>

        <div className="animate-shelfmate-in-delay-1 shelfmate-card shelfmate-hover-card rounded-[20px] p-5 flex items-center gap-4">
          <PastelIconBadge variant="amber" size="lg">
            <span className="text-lg font-bold">★</span>
          </PastelIconBadge>
          <div>
            <p className="text-[12px] font-medium text-[#8E95A5]">Directory Avg</p>
            <p className="text-[26px] font-bold tracking-[-0.02em] text-[#111318] leading-tight">
              {Number(totalPlatformAverage).toFixed(1)}
            </p>
          </div>
        </div>

        <div className="animate-shelfmate-in-delay-2 shelfmate-card shelfmate-hover-card rounded-[20px] p-5 flex items-center gap-4">
          <PastelIconBadge variant="green" size="lg">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </PastelIconBadge>
          <div>
            <p className="text-[12px] font-medium text-[#8E95A5]">
              {selectedStore ? "Selected Reviews" : "Selected Store"}
            </p>
            <p className="text-[26px] font-bold tracking-[-0.02em] text-[#111318] leading-tight">
              {selectedStore ? ratings.length : "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Main Split Directory + Store Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Store Directory */}
        <div className="lg:col-span-5 shelfmate-card rounded-[22px] p-5 sm:p-6">
          <div className="relative mb-5">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5L17 17" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search by store name or address"
              value={search}
              onChange={handleSearch}
              className="w-full rounded-xl bg-[#F7F8FC] border border-[#E5E7F0] pl-10 pr-4 py-3 text-[13.5px] text-[#111318] placeholder:text-[#9CA3AF] outline-none focus:border-[#6E61F6] focus:bg-white focus:ring-4 focus:ring-[#6E61F6]/10 transition-all"
            />
          </div>

          <div className="mb-4">
            <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#111318]">
              View and Rate Stores
            </h2>
            <p className="text-[13px] text-[#6B7280] mt-0.5">
              Select a storefront to view customer reviews and submit yours.
            </p>
          </div>

          <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
            {stores.length === 0 ? (
              <div className="rounded-2xl bg-[#FAFAFD] border border-[#ECECF5] py-10 px-4 text-center">
                <p className="text-[13.5px] font-medium text-[#6B7280]">
                  No stores match your search.
                </p>
              </div>
            ) : (
              stores.map((store, idx) => {
                const storeRating = store.rating || 0;
                const isSelected = selectedStore?.id === store.id;
                const badgeClass = monogramStyles[idx % monogramStyles.length];

                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => setSelectedStore(store)}
                    className={`group shelfmate-press w-full text-left border rounded-2xl p-4 flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? "border-[#6E61F6] bg-[#F7F6FF] shadow-[0_8px_22px_-10px_rgba(110,97,246,0.35)]"
                        : "border-[#ECECF5] bg-white hover:border-[#D9D4FF] hover:bg-[#FAFAFD]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-12 h-12 rounded-xl font-bold text-[15px] flex items-center justify-center shrink-0 ${badgeClass}`}
                      >
                        {store.name?.slice(0, 2).toUpperCase() || "ST"}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-[15px] font-semibold text-[#111318] truncate">
                          {store.name}
                        </h3>
                        <p className="text-[12.5px] text-[#6B7280] truncate mt-0.5">
                          {store.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <div className="text-right">
                        <StarRow rating={storeRating} size="sm" />
                        <p className="text-[12.5px] font-semibold text-[#111318] mt-0.5">
                          {Number(storeRating).toFixed(1)}{" "}
                          <span className="text-[#8E95A5] font-normal text-[11px]">
                            ({store.ratingCount || 0})
                          </span>
                        </p>
                      </div>
                      <span className="text-[#9CA3AF] text-lg transition-transform duration-200 group-hover:translate-x-0.5">›</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Store Detail & Ratings */}
        <div className="lg:col-span-7">
          {selectedStore ? (
            <div key={selectedStore.id} className="animate-shelfmate-in shelfmate-card rounded-[22px] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#F1EFFF] text-[#6E61F6] font-bold text-xl flex items-center justify-center shrink-0">
                    {selectedStore.name?.slice(0, 2).toUpperCase() || "ST"}
                  </div>
                  <div>
                    <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111318]">
                      {selectedStore.name}
                    </h2>
                    <p className="text-[13.5px] text-[#6B7280] mt-1">
                      {selectedStore.address}
                    </p>
                    <p className="text-[12.5px] text-[#8E95A5] mt-0.5">
                      {selectedStore.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitError("");
                    if (userRating) {
                      setRating(userRating.rating);
                      setComment(userRating.comment || "");
                    } else {
                      setRating(5);
                      setComment("");
                    }
                    setShowRating(true);
                  }}
                  className="shelfmate-press rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] text-white px-6 py-2.5 text-[13px] font-semibold shadow-[0_10px_24px_-8px_rgba(110,97,246,0.55)] shrink-0 cursor-pointer"
                >
                  {userRating ? "Modify Rating" : "Rate this Store"}
                </button>
              </div>

              {/* Score Strip */}
              <div className="my-6 rounded-2xl bg-[#FAFAFD] border border-[#ECECF5] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <PastelIconBadge variant="amber" size="lg">
                    <span className="text-xl font-bold">★</span>
                  </PastelIconBadge>
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[28px] font-bold tracking-[-0.02em] text-[#111318]">
                        {Number(averageRating).toFixed(1)}
                      </span>
                      <span className="text-[13px] text-[#8E95A5]">/ 5.0</span>
                    </div>
                    <p className="text-[12.5px] text-[#6B7280]">
                      Based on {ratings.length}{" "}
                      {ratings.length === 1 ? "review" : "reviews"}
                    </p>
                  </div>
                </div>

                {userRating && (
                  <div className="rounded-xl bg-[#F1EFFF] border border-[#D9D4FF] px-3.5 py-2 text-[12px]">
                    <span className="text-[#6E61F6] font-semibold">
                      Your rating: {userRating.rating}/5 ★
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[17px] font-semibold text-[#111318]">
                  User Ratings
                </h3>
                <span className="text-[12px] text-[#8E95A5]">
                  {ratings.length} total
                </span>
              </div>

              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {ratings.length === 0 ? (
                  <div className="rounded-2xl bg-[#FAFAFD] border border-[#ECECF5] py-10 text-center">
                    <p className="text-[13.5px] text-[#6B7280]">
                      No ratings yet. Be the first to review this store!
                    </p>
                  </div>
                ) : (
                  ratings.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#ECECF5] bg-[#FAFAFD] p-4 sm:p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#F1EFFF] text-[#6E61F6] font-bold text-sm flex items-center justify-center shrink-0">
                            {item.user?.name?.charAt(0)?.toUpperCase() || "U"}
                          </div>
                          <div>
                            <p className="text-[14px] font-semibold text-[#111318]">
                              {item.user?.name}
                            </p>
                            <StarRow rating={item.rating} size="sm" />
                          </div>
                        </div>

                        <span className="text-[12px] text-[#8E95A5]">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      {item.comment && (
                        <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4B5563] pl-[52px]">
                          {item.comment}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            <div className="shelfmate-card rounded-[22px] min-h-[440px] flex items-center justify-center p-8 text-center">
              <div className="max-w-xs">
                <div className="w-14 h-14 rounded-2xl bg-[#F1EFFF] text-[#6E61F6] flex items-center justify-center mx-auto mb-4 text-2xl">
                  ★
                </div>
                <h2 className="text-[20px] font-semibold text-[#111318]">
                  Select a store
                </h2>
                <p className="text-[13.5px] text-[#6B7280] mt-1.5 leading-relaxed">
                  Choose any store from the directory on the left to inspect its ratings and share your review.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Rating Modal */}
      {showRating && selectedStore && (
        <div className="fixed inset-0 z-50 bg-[#111318]/40 backdrop-blur-xs flex items-center justify-center px-4">
          <div className="animate-shelfmate-modal w-full max-w-md bg-white border border-[#ECECF5] rounded-[24px] shadow-[0_24px_60px_-15px_rgba(17,19,24,0.22)] p-6 sm:p-7">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111318]">
                  Rate {selectedStore.name}
                </h2>
                <p className="text-[12.5px] text-[#6B7280] mt-0.5">
                  Share your honest experience on ShelfMate.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowRating(false)}
                className="w-8 h-8 rounded-full bg-[#F7F8FC] hover:bg-[#ECECF5] text-[#6B7280] hover:text-[#111318] flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRating}>
              <label className="block text-[12.5px] font-medium text-[#374151]">
                Your Rating
              </label>

              <div className="flex items-center justify-between my-3">
                <div className="flex gap-2.5 text-3xl">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      type="button"
                      key={value}
                      onClick={() => setRating(value)}
                      className={`transition-transform duration-150 hover:scale-115 active:scale-95 cursor-pointer ${
                        value <= rating ? "text-[#F5B700]" : "text-[#E2E4EC]"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <span className="rounded-full bg-[#F1EFFF] text-[#6E61F6] text-[11.5px] font-semibold px-3 py-1">
                  {["Poor", "Fair", "Good", "Very Good", "Excellent"][rating - 1]}
                </span>
              </div>

              <label className="block text-[12.5px] font-medium text-[#374151] mb-1.5 mt-4">
                Comment (optional)
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your experience..."
                className="w-full h-28 bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl p-3.5 text-[13.5px] text-[#111318] placeholder:text-[#9CA3AF] outline-none resize-none focus:border-[#6E61F6] focus:bg-white focus:ring-4 focus:ring-[#6E61F6]/10 transition-all"
              />

              {submitError && (
                <div className="mt-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2 text-[12.5px] text-[#DC2626]">
                  {submitError}
                </div>
              )}

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] text-white py-3 text-[13.5px] font-semibold shadow-[0_10px_24px_-8px_rgba(110,97,246,0.55)] transition-all cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? "Saving..."
                    : userRating
                    ? "Update Rating"
                    : "Submit Rating"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowRating(false)}
                  className="rounded-full border border-[#E5E7F0] bg-white hover:bg-[#F7F8FC] text-[#4B5563] px-5 py-3 text-[13.5px] font-medium cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
};

export default Dashboard;
