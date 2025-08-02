// src/layouts/DashboardLayout.jsx
import React, { useState, useContext } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext/AuthContext";

const DashboardLayout = () => {
  const { user, logout, role } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/auth/login");
  };

  // Sidebar links
  const sidebarLinks = [
    { to: "/dashboard/add-pet", label: "Add a Pet" },
    { to: "/dashboard/my-pets", label: "My Added Pets" },
    { to: "/dashboard/adoption-requests", label: "Adoption Requests" },
    { to: "/dashboard/create-donation", label: "Create Donation Campaign" },
    { to: "/dashboard/my-donations", label: "My Donation Campaigns" },
    { to: "/dashboard/my-donations-list", label: "My Donations" },
  ];

  return (
    <div className="flex h-screen bg-[#FBF5DD] text-[#16404D]">
      {/* Sidebar */}
      <aside
        className={`flex flex-col bg-[#16404D] text-[#FBF5DD] w-64 space-y-6 py-7 px-4 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 left-0 z-30 lg:translate-x-0 lg:static lg:inset-auto`}
      >
        <div className="flex items-center justify-between px-4">
          <h1 className="text-2xl font-bold">PetAdopt</h1>
          {/* Toggle button on small screens */}
          <button
            className="lg:hidden text-[#DDA853] focus:outline-none"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col space-y-3 mt-10">
          {sidebarLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `block px-4 py-2 rounded hover:bg-[#DDA853] hover:text-[#16404D] transition ${
                  isActive ? "bg-[#DDA853] text-[#16404D] font-semibold" : ""
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              {label}
            </NavLink>
          ))}

          {/* Admin-only link */}
          {role === "admin" && (
            <NavLink
              to="/dashboard/users"
              className={({ isActive }) =>
                `block px-4 py-2 rounded hover:bg-[#DDA853] hover:text-[#16404D] transition ${
                  isActive ? "bg-[#DDA853] text-[#16404D] font-semibold" : ""
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              Manage Users
            </NavLink>
          )}

          <button
            onClick={handleLogout}
            className="mt-auto px-4 py-2 bg-red-600 rounded hover:bg-red-700 text-white font-semibold"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
        {/* Top navbar */}
        <header className="flex items-center justify-between bg-[#16404D] text-[#FBF5DD] p-4 shadow-md sticky top-0 z-20">
          <button
            className="lg:hidden text-[#DDA853] text-2xl font-bold focus:outline-none"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            ☰
          </button>
          <h2 className="text-xl font-semibold">User Dashboard</h2>
          <div className="flex items-center space-x-3">
            <img
              src={user?.photoURL || "/default-avatar.png"}
              alt="Profile"
              className="w-10 h-10 rounded-full border-2 border-[#DDA853]"
              title={user?.displayName || "User"}
            />
            <span className="hidden sm:block">{user?.displayName || "User"}</span>
          </div>
        </header>

        {/* Page content rendered here */}
        <main className="flex-1 overflow-auto p-6 bg-[#FBF5DD]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
