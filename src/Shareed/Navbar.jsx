// src/components/Navbar.jsx

import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext/AuthContext";

const Navbar = () => {
  const { user, logout, role } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setDropdownOpen(false);
    navigate("/auth/login");
  };

  const navlinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-[#DDA853] font-semibold"
              : "text-[#FBF5DD] hover:text-[#DDA853]"
          }
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/donations"
          className={({ isActive }) =>
            isActive
              ? "text-[#DDA853] font-semibold"
              : "text-[#FBF5DD] hover:text-[#DDA853]"
          }
        >
          Donations
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/pets"
          className={({ isActive }) =>
            isActive
              ? "text-[#DDA853] font-semibold"
              : "text-[#FBF5DD] hover:text-[#DDA853]"
          }
        >
          Pet Listing
        </NavLink>
      </li>

      {user && (
        <li>
          <NavLink
            to="/dashboard/add-pet"
            className={({ isActive }) =>
              isActive
                ? "text-[#DDA853] font-semibold"
                : "text-[#FBF5DD] hover:text-[#DDA853]"
            }
          >
            Add Pet
          </NavLink>
        </li>
      )}

      {!user && (
        <>
          <li>
            <NavLink
              to="/auth/login"
              className={({ isActive }) =>
                isActive
                  ? "text-[#DDA853] font-semibold"
                  : "text-[#FBF5DD] hover:text-[#DDA853]"
              }
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/auth/register"
              className={({ isActive }) =>
                isActive
                  ? "text-[#DDA853] font-semibold"
                  : "text-[#FBF5DD] hover:text-[#DDA853]"
              }
            >
              Register
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <div>
      <div className="navbar bg-[#16404D] shadow-md px-4 sticky top-0 z-50 min-h-[64px]">
        {/* Left */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden text-[#FBF5DD]"
              aria-label="Toggle Menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-[#16404D] rounded-box z-10 mt-3 w-52 p-2 shadow"
            >
              {navlinks}
            </ul>
          </div>
          <NavLink
            to="/"
            className="btn btn-ghost normal-case text-xl text-[#FBF5DD]"
          >
            PetAdopt
          </NavLink>
        </div>

        {/* Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-4">{navlinks}</ul>
        </div>

        {/* Right */}
        <div className="navbar-end">
          {user ? (
            <div className="relative">
              <img
                src={user.photoURL || "/default-avatar.png"}
                alt="Profile"
                className="w-10 h-10 rounded-full cursor-pointer border-2 border-[#A6CDC6]"
                onClick={() => setDropdownOpen((prev) => !prev)}
                title={user.displayName}
              />
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                  <div className="px-4 py-2 text-sm text-gray-800 border-b">
                    {user.displayName || "User"}
                  </div>
                  <NavLink
                    to="/dashboard"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Dashboard
                  </NavLink>
                  <NavLink
                    to="/dashboard/my-pets"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    My Pets
                  </NavLink>
                  <NavLink
                    to="/dashboard/create-donation"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Create Campaign
                  </NavLink>
                  <NavLink
                    to="/dashboard/my-donations"
                    className={({ isActive }) =>
                      `block px-4 py-2 text-sm ${
                        isActive
                          ? "text-[#DDA853] font-semibold"
                          : "text-gray-700 hover:bg-gray-100"
                      }`
                    }
                    onClick={() => setDropdownOpen(false)}
                  >
                    My Donations
                  </NavLink>
                  <NavLink
                    to="/dashboard/adoption-requests"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Adoption Requests
                  </NavLink>

                  {/* Admin-only link */}
                  {role === "admin" && (
                    <NavLink
                      to="/dashboard/users"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Manage Users
                    </NavLink>
                  )}

                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <NavLink
              to="/auth/login"
              className="btn bg-[#DDA853] text-white border-none hover:bg-[#c89342]"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
