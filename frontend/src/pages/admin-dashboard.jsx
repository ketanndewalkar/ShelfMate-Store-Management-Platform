import { useEffect, useState } from "react";
import DashboardShell from "../components/DashboardShell";
import { PastelIconBadge } from "../components/ShelfMateUI";
import useAdminStore from "../store/adminStore";
import AdminChatbot from "../components/AdminChatbot";

const roleBadgeMap = {
  SYSTEM_ADMINISTRATOR: {
    label: "Admin",
    cls: "bg-[#F1EFFF] text-[#6E61F6]",
  },
  STORE_OWNER: {
    label: "Store Owner",
    cls: "bg-[#FFF4E5] text-[#D97706]",
  },
  USER: {
    label: "User",
    cls: "bg-[#E8FAEF] text-[#15803D]",
  },
};

const AdminDashboard = () => {
  const users = useAdminStore((state) => state.users);
  const stores = useAdminStore((state) => state.stores);
  const isLoading = useAdminStore((state) => state.isLoading);
  const getUsers = useAdminStore((state) => state.getUsers);
  const getStores = useAdminStore((state) => state.getStores);
  const addUser = useAdminStore((state) => state.addUser);
  const addStore = useAdminStore((state) => state.addStore);
  const getUser = useAdminStore((state) => state.getUser);

  const [activeTab, setActiveTab] = useState("users");

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");

  const [showUserForm, setShowUserForm] = useState(false);
  const [showStoreForm, setShowStoreForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formError, setFormError] = useState("");

  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "USER",
  });

  const [storeForm, setStoreForm] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });

  useEffect(() => {
    const storeSortBy = sortBy === "role" ? "name" : sortBy;
    getUsers(sortBy, order, search, role);
    getStores(storeSortBy, order, search);
  }, [activeTab, sortBy, order, search, role, getUsers, getStores]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setOrder("asc");
    }
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearch("");
    setRole("");
    setSortBy("name");
    setOrder("asc");
  };

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    try {
      await addUser(userForm);

      setUserForm({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "USER",
      });

      setShowUserForm(false);
    } catch (error) {
      setFormError(
        error.response?.data?.errors?.[0]?.message ||
          error.response?.data?.message ||
          "Failed to add user"
      );
    }
  };

  const handleStoreSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    try {
      await addStore({
        ...storeForm,
        ownerId: Number(storeForm.ownerId),
      });

      setStoreForm({
        name: "",
        email: "",
        address: "",
        ownerId: "",
      });

      setShowStoreForm(false);
    } catch (error) {
      setFormError(
        error.response?.data?.errors?.[0]?.message ||
          error.response?.data?.message ||
          "Failed to add store"
      );
    }
  };

  const handleViewUser = async (id) => {
    try {
      const user = await getUser(id);
      setSelectedUser(user);
    } catch (error) {
      console.log(error);
    }
  };

  const storeOwners = users.filter((user) => user.role === "STORE_OWNER");

  return (
    <DashboardShell
      title="Admin Dashboard"
      subtitle="Manage ShelfMate users, store owners, and registered storefronts."
      activeNavKey={activeTab}
      onSelectNav={(key) => switchTab(key)}
      navItems={[
        {
          key: "users",
          label: "Users",
          icon: (
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.8">
              <circle cx="10" cy="6.5" r="3" />
              <path d="M4 16.5c0-2.8 2.7-4.5 6-4.5s6 1.7 6 4.5" strokeLinecap="round" />
            </svg>
          ),
        },
        {
          key: "stores",
          label: "Stores",
          icon: (
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.8">
              <path d="M3.5 8.5L5 4h10l1.5 4.5a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-5 0Z" />
              <path d="M4.5 10.5V16h11v-5.5" />
            </svg>
          ),
        },
      ]}
      headerActions={
        activeTab === "users" ? (
          <button
            type="button"
            onClick={() => {
              setFormError("");
              setShowUserForm(true);
            }}
            className="shelfmate-press rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] text-white px-5 py-2 text-[13px] font-semibold shadow-[0_8px_20px_-6px_rgba(110,97,246,0.5)] cursor-pointer"
          >
            + Add User
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setFormError("");
              setShowStoreForm(true);
            }}
            className="shelfmate-press rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] text-white px-5 py-2 text-[13px] font-semibold shadow-[0_8px_20px_-6px_rgba(110,97,246,0.5)] cursor-pointer"
          >
            + Add Store
          </button>
        )
      }
    >
      {/* 3 KPI Stat Cards matching Hero mockup */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <div className="animate-shelfmate-in shelfmate-card shelfmate-hover-card rounded-[20px] p-5 flex items-center gap-4">
          <PastelIconBadge variant="purple" size="lg">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.8">
              <circle cx="10" cy="6.5" r="3" />
              <path d="M4 16.5c0-2.8 2.7-4.5 6-4.5s6 1.7 6 4.5" strokeLinecap="round" />
            </svg>
          </PastelIconBadge>
          <div>
            <p className="text-[12.5px] font-medium text-[#8E95A5]">Total Users</p>
            <p className="text-[28px] font-bold tracking-[-0.02em] text-[#111318] leading-tight">
              {users.length}
            </p>
          </div>
        </div>

        <div className="animate-shelfmate-in-delay-1 shelfmate-card shelfmate-hover-card rounded-[20px] p-5 flex items-center gap-4">
          <PastelIconBadge variant="amber" size="lg">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.8">
              <path d="M3.5 8.5L5 4h10l1.5 4.5a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-5 0Z" />
              <path d="M4.5 10.5V16h11v-5.5" />
            </svg>
          </PastelIconBadge>
          <div>
            <p className="text-[12.5px] font-medium text-[#8E95A5]">Total Stores</p>
            <p className="text-[28px] font-bold tracking-[-0.02em] text-[#111318] leading-tight">
              {stores.length}
            </p>
          </div>
        </div>

        <div className="animate-shelfmate-in-delay-2 shelfmate-card shelfmate-hover-card rounded-[20px] p-5 flex items-center gap-4">
          <PastelIconBadge variant="green" size="lg">
            <span className="text-lg font-bold">★</span>
          </PastelIconBadge>
          <div>
            <p className="text-[12.5px] font-medium text-[#8E95A5]">Store Owners</p>
            <p className="text-[28px] font-bold tracking-[-0.02em] text-[#111318] leading-tight">
              {storeOwners.length}
            </p>
          </div>
        </div>
      </div>

      {/* Main Directory Table Card */}
      <div className="shelfmate-card rounded-[22px] overflow-hidden">
        {/* Toolbar */}
        <div className="p-5 sm:p-6 border-b border-[#ECECF5] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="inline-flex items-center rounded-full bg-[#F7F8FC] border border-[#ECECF5] p-1 self-start">
            <button
              type="button"
              onClick={() => switchTab("users")}
              className={`px-5 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                activeTab === "users"
                  ? "bg-[#6E61F6] text-white shadow-xs"
                  : "text-[#6B7280] hover:text-[#111318]"
              }`}
            >
              Users
            </button>
            <button
              type="button"
              onClick={() => switchTab("stores")}
              className={`px-5 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                activeTab === "stores"
                  ? "bg-[#6E61F6] text-white shadow-xs"
                  : "text-[#6B7280] hover:text-[#111318]"
              }`}
            >
              Stores
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 flex-1 md:max-w-lg">
            <input
              type="text"
              placeholder="Search by name, email or address"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-2.5 text-[13.5px] text-[#111318] placeholder:text-[#9CA3AF] outline-none focus:border-[#6E61F6] focus:bg-white transition-all"
            />

            {activeTab === "users" && (
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-2.5 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white transition-all"
              >
                <option value="">All Roles</option>
                <option value="USER">User</option>
                <option value="STORE_OWNER">Store Owner</option>
                <option value="SYSTEM_ADMINISTRATOR">Admin</option>
              </select>
            )}
          </div>
        </div>

        {/* Table Content */}
        {isLoading ? (
          <div className="text-center text-[#6B7280] py-20 text-[14px]">
            Loading records...
          </div>
        ) : activeTab === "users" ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px]">
              <thead className="bg-[#FAFAFD] border-b border-[#ECECF5]">
                <tr className="text-left text-[12px] font-semibold text-[#6B7280]">
                  <th
                    onClick={() => handleSort("name")}
                    className="px-6 py-3.5 cursor-pointer hover:text-[#111318]"
                  >
                    Name {sortBy === "name" && (order === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    onClick={() => handleSort("email")}
                    className="px-6 py-3.5 cursor-pointer hover:text-[#111318]"
                  >
                    Email {sortBy === "email" && (order === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    onClick={() => handleSort("address")}
                    className="px-6 py-3.5 cursor-pointer hover:text-[#111318]"
                  >
                    Address {sortBy === "address" && (order === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    onClick={() => handleSort("role")}
                    className="px-6 py-3.5 cursor-pointer hover:text-[#111318]"
                  >
                    Role {sortBy === "role" && (order === "asc" ? "↑" : "↓")}
                  </th>
                  <th className="px-6 py-3.5">Rating</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F1F1F7] text-[13.5px]">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-[#6B7280]">
                      No users found.
                    </td>
                  </tr>
                ) : (
                  users.map((u) => {
                    const badge = roleBadgeMap[u.role] || {
                      label: u.role,
                      cls: "bg-[#F3F4F6] text-[#4B5563]",
                    };

                    return (
                      <tr
                        key={u.id}
                        className="hover:bg-[#FAFAFD] transition-colors"
                      >
                        <td className="px-6 py-4 font-semibold text-[#111318]">
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-[#F1EFFF] text-[#6E61F6] text-xs font-bold flex items-center justify-center shrink-0">
                              {u.name?.charAt(0)?.toUpperCase() || "U"}
                            </span>
                            <span>{u.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-[#6B7280]">{u.email}</td>
                        <td className="px-6 py-4 text-[#6B7280]">{u.address}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-[11.5px] font-semibold ${badge.cls}`}
                          >
                            {badge.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-medium text-[#111318]">
                          {u.role === "STORE_OWNER"
                            ? `${Number(u.averageRating || 0).toFixed(1)} ★`
                            : "—"}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleViewUser(u.id)}
                            className="rounded-full bg-[#F1EFFF] hover:bg-[#6E61F6] text-[#6E61F6] hover:text-white px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead className="bg-[#FAFAFD] border-b border-[#ECECF5]">
                <tr className="text-left text-[12px] font-semibold text-[#6B7280]">
                  <th
                    onClick={() => handleSort("name")}
                    className="px-6 py-3.5 cursor-pointer hover:text-[#111318]"
                  >
                    Name {sortBy === "name" && (order === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    onClick={() => handleSort("email")}
                    className="px-6 py-3.5 cursor-pointer hover:text-[#111318]"
                  >
                    Email {sortBy === "email" && (order === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    onClick={() => handleSort("address")}
                    className="px-6 py-3.5 cursor-pointer hover:text-[#111318]"
                  >
                    Address {sortBy === "address" && (order === "asc" ? "↑" : "↓")}
                  </th>
                  <th className="px-6 py-3.5">Rating</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F1F1F7] text-[13.5px]">
                {stores.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-[#6B7280]">
                      No stores found.
                    </td>
                  </tr>
                ) : (
                  stores.map((store) => (
                    <tr
                      key={store.id}
                      className="hover:bg-[#FAFAFD] transition-colors"
                    >
                      <td className="px-6 py-4 font-semibold text-[#111318]">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-xl bg-[#FFF4E5] text-[#D97706] text-xs font-bold flex items-center justify-center shrink-0">
                            {store.name?.slice(0, 2).toUpperCase() || "ST"}
                          </span>
                          <span>{store.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#6B7280]">{store.email}</td>
                      <td className="px-6 py-4 text-[#6B7280]">{store.address}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8E5] text-[#B45309] px-3 py-1 text-[12px] font-semibold">
                          <span className="text-[#F5B700]">★</span>
                          {Number(store.rating || 0).toFixed(1)}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add User Modal */}
      {showUserForm && (
        <div className="fixed inset-0 z-50 bg-[#111318]/40 backdrop-blur-xs flex items-center justify-center px-4">
          <div className="animate-shelfmate-modal w-full max-w-md bg-white border border-[#ECECF5] rounded-[24px] shadow-[0_24px_60px_-15px_rgba(17,19,24,0.22)] p-6 sm:p-7">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-[20px] font-semibold text-[#111318]">Add User</h2>
              <button
                type="button"
                onClick={() => setShowUserForm(false)}
                className="w-8 h-8 rounded-full bg-[#F7F8FC] hover:bg-[#ECECF5] text-[#6B7280] hover:text-[#111318] flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUserSubmit} className="space-y-3.5">
              <input
                type="text"
                placeholder="Full Name"
                value={userForm.name}
                onChange={(e) =>
                  setUserForm({ ...userForm, name: e.target.value })
                }
                className="w-full bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-3 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white"
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={userForm.email}
                onChange={(e) =>
                  setUserForm({ ...userForm, email: e.target.value })
                }
                className="w-full bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-3 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white"
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={userForm.password}
                onChange={(e) =>
                  setUserForm({ ...userForm, password: e.target.value })
                }
                className="w-full bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-3 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white"
                required
              />

              <input
                type="text"
                placeholder="Address"
                value={userForm.address}
                onChange={(e) =>
                  setUserForm({ ...userForm, address: e.target.value })
                }
                className="w-full bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-3 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white"
                required
              />

              <select
                value={userForm.role}
                onChange={(e) =>
                  setUserForm({ ...userForm, role: e.target.value })
                }
                className="w-full bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-3 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white"
              >
                <option value="USER">User</option>
                <option value="STORE_OWNER">Store Owner</option>
                <option value="SYSTEM_ADMINISTRATOR">Admin</option>
              </select>

              {formError && (
                <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2 text-[12.5px] text-[#DC2626]">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] text-white py-3 text-[13.5px] font-semibold shadow-[0_10px_24px_-8px_rgba(110,97,246,0.55)] transition-all cursor-pointer mt-2"
              >
                Add User
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Store Modal */}
      {showStoreForm && (
        <div className="fixed inset-0 z-50 bg-[#111318]/40 backdrop-blur-xs flex items-center justify-center px-4">
          <div className="animate-shelfmate-modal w-full max-w-md bg-white border border-[#ECECF5] rounded-[24px] shadow-[0_24px_60px_-15px_rgba(17,19,24,0.22)] p-6 sm:p-7">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-[20px] font-semibold text-[#111318]">Add Store</h2>
              <button
                type="button"
                onClick={() => setShowStoreForm(false)}
                className="w-8 h-8 rounded-full bg-[#F7F8FC] hover:bg-[#ECECF5] text-[#6B7280] hover:text-[#111318] flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleStoreSubmit} className="space-y-3.5">
              <input
                type="text"
                placeholder="Store Name"
                value={storeForm.name}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, name: e.target.value })
                }
                className="w-full bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-3 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white"
                required
              />

              <input
                type="email"
                placeholder="Store Email"
                value={storeForm.email}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, email: e.target.value })
                }
                className="w-full bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-3 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white"
                required
              />

              <input
                type="text"
                placeholder="Address"
                value={storeForm.address}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, address: e.target.value })
                }
                className="w-full bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-3 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white"
                required
              />

              <select
                value={storeForm.ownerId}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, ownerId: e.target.value })
                }
                className="w-full bg-[#F7F8FC] border border-[#E5E7F0] rounded-xl px-4 py-3 text-[13.5px] text-[#111318] outline-none focus:border-[#6E61F6] focus:bg-white"
                required
              >
                <option value="">Select Store Owner</option>
                {storeOwners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name} — {owner.email}
                  </option>
                ))}
              </select>

              {formError && (
                <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2 text-[12.5px] text-[#DC2626]">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] text-white py-3 text-[13.5px] font-semibold shadow-[0_10px_24px_-8px_rgba(110,97,246,0.55)] transition-all cursor-pointer mt-2"
              >
                Add Store
              </button>
            </form>
          </div>
        </div>
      )}

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-[#111318]/40 backdrop-blur-xs flex items-center justify-center px-4">
          <div className="animate-shelfmate-modal w-full max-w-md bg-white border border-[#ECECF5] rounded-[24px] shadow-[0_24px_60px_-15px_rgba(17,19,24,0.22)] p-6 sm:p-7">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-[20px] font-semibold text-[#111318]">
                User Details
              </h2>
              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="w-8 h-8 rounded-full bg-[#F7F8FC] hover:bg-[#ECECF5] text-[#6B7280] hover:text-[#111318] flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-[#FAFAFD] border border-[#ECECF5] p-3.5">
                <p className="text-[11.5px] font-medium text-[#8E95A5]">Name</p>
                <p className="text-[14.5px] font-semibold text-[#111318] mt-0.5">
                  {selectedUser.name}
                </p>
              </div>

              <div className="rounded-xl bg-[#FAFAFD] border border-[#ECECF5] p-3.5">
                <p className="text-[11.5px] font-medium text-[#8E95A5]">Email</p>
                <p className="text-[14px] text-[#111318] mt-0.5">
                  {selectedUser.email}
                </p>
              </div>

              <div className="rounded-xl bg-[#FAFAFD] border border-[#ECECF5] p-3.5">
                <p className="text-[11.5px] font-medium text-[#8E95A5]">Address</p>
                <p className="text-[14px] text-[#111318] mt-0.5">
                  {selectedUser.address}
                </p>
              </div>

              <div className="rounded-xl bg-[#FAFAFD] border border-[#ECECF5] p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11.5px] font-medium text-[#8E95A5]">Role</p>
                  <p className="text-[14px] font-semibold text-[#111318] mt-0.5">
                    {roleBadgeMap[selectedUser.role]?.label || selectedUser.role}
                  </p>
                </div>

                {selectedUser.role === "STORE_OWNER" && (
                  <div className="text-right">
                    <p className="text-[11.5px] font-medium text-[#8E95A5]">
                      Avg Rating
                    </p>
                    <p className="text-[18px] font-bold text-[#6E61F6] mt-0.5">
                      {Number(selectedUser.averageRating || 0).toFixed(1)} ★
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <AdminChatbot />
    </DashboardShell>
  );
};

export default AdminDashboard;
