import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";

const UsersList = () => {
  const { user } = useContext(AuthContext); // get logged-in user info from context
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all users from backend with admin header
  const fetchUsers = async () => {
    if (!user?.email) return; // wait for user email
    try {
      const { data } = await axios.get("https://b11-a12-server-1.onrender.com/api/users", {
        headers: {
          "x-user-email": user.email,
        },
      });
      setUsers(data);
    } catch (error) {
      console.error("Failed to fetch users", error);
      Swal.fire("Error", "Failed to load users", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [user?.email]);

  // Promote a user to admin role
  const makeAdmin = async (email) => {
    try {
      await axios.patch(
        `https://b11-a12-server-1.onrender.com/api/users/${email}/role`,
        { role: "admin" },
        {
          headers: {
            "x-user-email": user.email,
          },
        }
      );
      Swal.fire("Success", `${email} is now an admin`, "success");
      fetchUsers(); // refresh the list after update
    } catch (error) {
      console.error("Failed to make admin", error);
      Swal.fire("Error", "Failed to update user role", "error");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading users...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4 text-[#16404D]">All Users</h2>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-[#A6CDC6] text-[#16404D]">
            <th className="border border-gray-300 p-2">Profile</th>
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Email</th>
            <th className="border border-gray-300 p-2">Role</th>
            <th className="border border-gray-300 p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center p-4">No users found.</td>
            </tr>
          )}
          {users.map(({ _id, name, email, role, profileImage }) => (
            <tr key={_id} className="text-center border-t border-gray-300">
              <td className="p-2">
                <img
                  src={profileImage || "https://via.placeholder.com/40"}
                  alt={name}
                  className="w-10 h-10 rounded-full mx-auto"
                />
              </td>
              <td className="p-2">{name}</td>
              <td className="p-2">{email}</td>
              <td className="p-2 capitalize">{role || "user"}</td>
              <td className="p-2">
                {role !== "admin" ? (
                  <button
                    onClick={() => makeAdmin(email)}
                    className="bg-[#DDA853] text-white px-3 py-1 rounded hover:bg-[#c48b3d] transition"
                  >
                    Make Admin
                  </button>
                ) : (
                  <span className="text-green-600 font-semibold">Admin</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersList;
