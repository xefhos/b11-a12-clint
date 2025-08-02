import { useEffect, useState, useContext } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";

const AdoptionRequests = () => {
  const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`https://b11-a12-server-1.onrender.com/api/adoptions?ownerEmail=${user.email}`)
        .then((res) => setRequests(res.data))
        .catch((err) => console.error("Failed to fetch requests", err));
    }
  }, [user]);

  const updateStatus = async (id, status) => {
    const result = await Swal.fire({
      title: `Are you sure you want to ${status} this request?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, ${status}`,
    });

    if (result.isConfirmed) {
      try {
        await axios.patch(`https://b11-a12-server-1.onrender.com/api/adoptions/${id}/status`, { status });

        setRequests((prev) =>
          prev.map((req) =>
            req._id === id ? { ...req, status } : req
          )
        );

        Swal.fire("Updated!", `Request has been ${status}.`, "success");
      } catch (err) {
        console.error("Failed to update request", err);
        Swal.fire("Error!", "Something went wrong.", "error");
      }
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-[#16404D]">Adoption Requests</h2>

      <div className="overflow-x-auto rounded-lg border border-[#A6CDC6]">
        <table className="min-w-full divide-y divide-[#A6CDC6] text-left bg-white">
          <thead className="bg-[#A6CDC6] text-white">
            <tr>
              <th className="p-4">Pet</th>
              <th className="p-4">Requester</th>
              <th className="p-4">Contact Info</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req._id} className="border-b hover:bg-[#FBF5DD]/40">
                <td className="p-4 flex items-center gap-3">
                  <img src={req.petImage} alt={req.petName} className="w-12 h-12 rounded-full" />
                  <span>{req.petName}</span>
                </td>
                <td className="p-4">
                  {req.requesterName}
                  <br />
                  <span className="text-sm text-gray-500">{req.requesterEmail}</span>
                </td>
                <td className="p-4">
                  📞 {req.requesterPhone}
                  <br />
                  📍 {req.requesterAddress}
                </td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 text-sm rounded-full font-medium ${
                      req.status === "accepted"
                        ? "bg-green-100 text-green-700"
                        : req.status === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {req.status}
                  </span>
                </td>
                <td className="p-4 text-center space-x-2">
                  {req.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(req._id, "accepted")}
                        className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => updateStatus(req._id, "rejected")}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {req.status !== "pending" && <span className="text-sm text-gray-500">No actions</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {requests.length === 0 && (
          <p className="text-center p-6 text-gray-500">No adoption requests found.</p>
        )}
      </div>
    </div>
  );
};

export default AdoptionRequests;
