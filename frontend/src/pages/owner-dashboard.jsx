import { useEffect } from "react";
import useAuthStore from "../store/authStore";
import useStoreStore from "../store/storeStore";
import DashboardShell from "../components/DashboardShell";
import { PastelIconBadge, StarRow } from "../components/ShelfMateUI";

const OwnerDashboard = () => {
  const user = useAuthStore((state) => state.authUser);

  const store = useStoreStore((state) => state.store);
  const averageRating = useStoreStore((state) => state.averageRating);
  const ratings = useStoreStore((state) => state.ratings);
  const isLoading = useStoreStore((state) => state.isLoading);
  const getDashboard = useStoreStore((state) => state.getDashboard);

  useEffect(() => {
    getDashboard();
  }, [getDashboard]);

  const fiveStarCount = ratings.filter((item) => item.rating === 5).length;

  return (
    <DashboardShell
      title="Store Owner Dashboard"
      subtitle={`Welcome back, ${user?.name || "Owner"} — monitor your ShelfMate store performance.`}
      navItems={[
        {
          key: "owner-overview",
          label: "Store Overview",
          to: "/owner-dashboard",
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
      {isLoading ? (
        <div className="shelfmate-card rounded-[22px] py-20 flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 rounded-full border-3 border-[#E6E4FA] border-t-[#6E61F6] animate-spin" />
          <p className="text-[13.5px] text-[#6B7280]">Loading store metrics...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Store Profile Card */}
          {store && (
            <div className="animate-shelfmate-in shelfmate-card rounded-[22px] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#F1EFFF] text-[#6E61F6] font-bold text-xl flex items-center justify-center shrink-0">
                  {store.name?.slice(0, 2).toUpperCase() || "SM"}
                </div>
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#6E61F6]">
                    Your Storefront
                  </p>
                  <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111318] mt-0.5">
                    {store.name}
                  </h2>
                  <p className="text-[13.5px] text-[#6B7280] mt-0.5">
                    {store.address}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 self-start sm:self-center rounded-full bg-[#E8FAEF] text-[#15803D] px-4 py-1.5 text-[12px] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                Active on ShelfMate
              </span>
            </div>
          )}

          {/* 3 KPI Stat Cards matching hero dashboard mockup */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="animate-shelfmate-in shelfmate-card shelfmate-hover-card rounded-[22px] p-6">
              <div className="flex items-center gap-3.5">
                <PastelIconBadge variant="amber" size="lg">
                  <span className="text-xl font-bold">★</span>
                </PastelIconBadge>
                <div>
                  <p className="text-[12.5px] font-medium text-[#8E95A5]">
                    Average Rating
                  </p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-[30px] font-bold tracking-[-0.025em] text-[#111318]">
                      {Number(averageRating).toFixed(1)}
                    </span>
                    <span className="text-[12.5px] text-[#8E95A5]">/ 5.0</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#F3F4F8] flex items-center justify-between">
                <StarRow rating={averageRating} size="sm" />
                <span className="text-[11.5px] text-[#6B7280]">Live score</span>
              </div>
            </div>

            <div className="animate-shelfmate-in-delay-1 shelfmate-card shelfmate-hover-card rounded-[22px] p-6">
              <div className="flex items-center gap-3.5">
                <PastelIconBadge variant="purple" size="lg">
                  <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 5.5h12v8H7l-3 2.5v-10.5Z" strokeLinejoin="round" />
                  </svg>
                </PastelIconBadge>
                <div>
                  <p className="text-[12.5px] font-medium text-[#8E95A5]">
                    Total Ratings
                  </p>
                  <p className="text-[30px] font-bold tracking-[-0.025em] text-[#111318] mt-0.5">
                    {ratings.length}
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#F3F4F8] text-[12px] text-[#6B7280]">
                Customer ratings received
              </div>
            </div>

            <div className="animate-shelfmate-in-delay-2 shelfmate-card shelfmate-hover-card rounded-[22px] p-6">
              <div className="flex items-center gap-3.5">
                <PastelIconBadge variant="green" size="lg">
                  <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </PastelIconBadge>
                <div>
                  <p className="text-[12.5px] font-medium text-[#8E95A5]">
                    5-Star Reviews
                  </p>
                  <p className="text-[30px] font-bold tracking-[-0.025em] text-[#111318] mt-0.5">
                    {fiveStarCount}
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#F3F4F8] text-[12px] text-[#6B7280]">
                Top satisfaction ratings
              </div>
            </div>
          </div>

          {/* Customer Ratings List */}
          <div className="shelfmate-card rounded-[22px] p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-[#111318]">
                  Customer Ratings
                </h2>
                <p className="text-[13px] text-[#6B7280] mt-0.5">
                  See what your customers think about your store.
                </p>
              </div>
              <span className="rounded-full bg-[#F7F8FC] border border-[#ECECF5] px-3.5 py-1 text-[12px] font-medium text-[#6B7280]">
                {ratings.length} {ratings.length === 1 ? "review" : "reviews"}
              </span>
            </div>

            {ratings.length === 0 ? (
              <div className="rounded-2xl bg-[#FAFAFD] border border-[#ECECF5] py-12 text-center">
                <p className="text-[14px] font-medium text-[#6B7280]">
                  No ratings yet.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {ratings.map((item) => (
                  <div
                    key={item.id}
                    className="shelfmate-hover-card rounded-2xl border border-[#ECECF5] bg-[#FAFAFD] px-5 py-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-full bg-[#F1EFFF] text-[#6E61F6] font-bold text-sm flex items-center justify-center shrink-0">
                          {item.user?.name?.charAt(0)?.toUpperCase() || "C"}
                        </div>
                        <div>
                          <p className="text-[14.5px] font-semibold text-[#111318]">
                            {item.user?.name}
                          </p>
                          <div className="mt-0.5">
                            <StarRow rating={item.rating} size="sm" />
                          </div>
                        </div>
                      </div>

                      <span className="rounded-full bg-white border border-[#ECECF5] px-3 py-1 text-[12px] font-semibold text-[#111318]">
                        {item.rating}/5 ★
                      </span>
                    </div>

                    {item.comment && (
                      <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4B5563] pl-[54px]">
                        {item.comment}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardShell>
  );
};

export default OwnerDashboard;
