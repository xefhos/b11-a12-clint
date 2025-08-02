import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useReactTable, getCoreRowModel, getPaginationRowModel, getSortedRowModel, flexRender } from "@tanstack/react-table";

const MyPets = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [pets, setPets] = useState([]);
  const [sorting, setSorting] = useState([]);
  const [openDeleteId, setOpenDeleteId] = useState(null);

  // Fetch pets added by the current user
  useEffect(() => {
    if (!user?.email) return;

    axios.get(`https://b11-a12-server-1.onrender.com/api/mypets?email=${user.email}`)
      .then(res => setPets(res.data))
      .catch(err => console.error("Failed to fetch my pets:", err));
  }, [user]);

  // Table columns definition
  const columns = [
    {
      header: "Serial",
      accessorFn: (_, index) => index + 1,
      id: "serial"
    },
    {
      header: "Pet Name",
      accessorKey: "name",
    },
    {
      header: "Category",
      accessorKey: "category",
    },
    {
      header: "Image",
      cell: ({ row }) => (
        <img src={row.original.image} alt={row.original.name} className="w-16 h-16 object-cover rounded" />
      ),
    },
    {
      header: "Adoption Status",
      cell: ({ row }) => (
        <span className={`font-semibold ${row.original.adopted ? "text-green-600" : "text-red-600"}`}>
          {row.original.adopted ? "Adopted" : "Not Adopted"}
        </span>
      ),
    },
    {
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/dashboard/update-pet/${row.original._id}`)}
            className="bg-yellow-500 hover:bg-yellow-600 px-3 py-1 text-white rounded"
          >
            Update
          </button>

          <button
            onClick={() => setOpenDeleteId(row.original._id)}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 text-white rounded"
          >
            Delete
          </button>

          {!row.original.adopted && (
            <button
              onClick={() => markAsAdopted(row.original._id)}
              className="bg-teal-600 hover:bg-teal-700 px-3 py-1 text-white rounded"
            >
              Adopted
            </button>
          )}
        </div>
      ),
    },
  ];

  // Table setup
  const table = useReactTable({
    data: pets,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  // 🐾 Handle Adopted button
  const markAsAdopted = async (id) => {
    try {
      await axios.patch(`https://b11-a12-server-1.onrender.com/api/pets/${id}`, { adopted: true });
      setPets(prev => prev.map(pet => pet._id === id ? { ...pet, adopted: true } : pet));
    } catch (err) {
      console.error("Failed to mark as adopted:", err);
    }
  };

  // 🐾 Handle Delete
  const confirmDelete = async () => {
    try {
      await axios.delete(`https://b11-a12-server-1.onrender.com/api/pets/${openDeleteId}`);
      setPets(prev => prev.filter(pet => pet._id !== openDeleteId));
      setOpenDeleteId(null);
    } catch (err) {
      console.error("Failed to delete pet:", err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">My Added Pets</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id} className="bg-gray-100">
                {headerGroup.headers.map(header => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="p-3 text-left cursor-pointer select-none"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {{
                      asc: " 🔼",
                      desc: " 🔽",
                    }[header.column.getIsSorted()] ?? null}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} className="border-t">
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="p-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        {table.getPageCount() > 1 && (
          <div className="mt-4 flex gap-2 justify-center">
            <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50">Previous</button>
            <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50">Next</button>
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {openDeleteId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-full max-w-md text-center">
            <h3 className="text-xl font-semibold mb-4">Are you sure you want to delete this pet?</h3>
            <div className="flex justify-center gap-4">
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded">Yes</button>
              <button onClick={() => setOpenDeleteId(null)} className="px-4 py-2 bg-gray-300 rounded">No</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyPets;
