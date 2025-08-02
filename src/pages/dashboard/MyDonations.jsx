// src/pages/dashboard/MyDonations.jsx
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";
import axios from "axios";
import { useReactTable, getCoreRowModel, flexRender } from "@tanstack/react-table";
import { FaEdit, FaPause, FaPlay, FaUsers } from "react-icons/fa";
import ViewDonatorsModal from "../../pages/Modals/ViewDonatorsModal"; // You already created this

const API_BASE_URL = "https://b11-a12-server-1.onrender.com"; // <-- Your backend base URL

const MyDonations = () => {
  const { user } = useContext(AuthContext);
  const [campaigns, setCampaigns] = useState([]);
  const [selectedDonators, setSelectedDonators] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`${API_BASE_URL}/api/donations?email=${user.email}`)
        .then(res => {
          setCampaigns(res.data);
        })
        .catch(err => {
          console.error("Failed to fetch user's donation campaigns:", err);
        });
    }
  }, [user]);

  const handlePauseToggle = (id, paused) => {
    axios
      .patch(`${API_BASE_URL}/api/donations/${id}`, { paused: !paused })
      .then(() => {
        setCampaigns(prev =>
          prev.map(c => (c._id === id ? { ...c, paused: !paused } : c))
        );
      })
      .catch(err => {
        console.error("Failed to toggle pause:", err);
      });
  };

  const handleViewDonators = (donators) => {
    setSelectedDonators(donators);
    setModalOpen(true);
  };

  const columns = [
    {
      header: "Pet Name",
      accessorKey: "petName",
    },
    {
      header: "Max Donation",
      accessorKey: "maxDonation", // Fixed key from maxAmount to maxDonation to match backend data
      cell: info => `$${info.getValue()}`,
    },
    {
      header: "Progress",
      cell: info => {
        const row = info.row.original;
        const percent = Math.min(100, (row.donatedAmount / row.maxDonation) * 100).toFixed(1);
        return (
          <div className="w-full bg-gray-200 rounded h-4">
            <div
              className="bg-green-500 h-4 rounded"
              style={{ width: `${percent}%` }}
              title={`${row.donatedAmount} / ${row.maxDonation}`}
            ></div>
          </div>
        );
      },
    },
    {
      header: "Actions",
      cell: info => {
        const row = info.row.original;
        return (
          <div className="flex gap-2">
            <button onClick={() => navigate(`/dashboard/edit-donation/${row._id}`)}>
              <FaEdit className="text-blue-500" />
            </button>
            <button onClick={() => handlePauseToggle(row._id, row.paused)}>
              {row.paused ? (
                <FaPlay className="text-green-500" title="Resume" />
              ) : (
                <FaPause className="text-red-500" title="Pause" />
              )}
            </button>
            <button onClick={() => handleViewDonators(row.donators || [])}>
              <FaUsers className="text-purple-500" />
            </button>
          </div>
        );
      },
    },
  ];

  const table = useReactTable({
    data: campaigns,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">My Donation Campaigns</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded">
          <thead className="bg-gray-100">
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} className="px-4 py-2 text-left">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} className="border-b">
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="px-4 py-2">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <ViewDonatorsModal donators={selectedDonators} onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
};

export default MyDonations;
