import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { AuthContext } from "../contexts/AuthContext/AuthContext";

const PetDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [pet, setPet] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    axios
      .get(`https://b11-a12-server-1.onrender.com/api/pets/${id}`)
      .then((res) => setPet(res.data))
      .catch((err) => console.error("Pet fetch error:", err));
  }, [id]);

  const handleAdopt = (e) => {
    e.preventDefault();

    if (!pet) return;

    const adoptionData = {
      petId: pet._id || pet.id,
      petName: pet.name,
      petImage: pet.image,
      requesterName: user.displayName,
      requesterEmail: user.email,
      requesterPhone: phone,
      requesterAddress: address,
      ownerEmail: pet.userEmail || pet.ownerEmail || "",
    };

    axios
      .post("https://b11-a12-server-1.onrender.com/api/adopt", adoptionData)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Adoption request submitted!",
          confirmButtonColor: "#DDA853",
        });
        setIsModalOpen(false);
        setPhone("");
        setAddress("");
      })
      .catch((err) => {
        console.error("Adoption error:", err);
        Swal.fire({
          icon: "error",
          title: "Failed to submit adoption request",
          text: "Please try again later.",
          confirmButtonColor: "#DDA853",
        });
      });
  };

  const handleAdoptClick = () => {
    if (!user) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "You must be logged in to adopt a pet.",
        showCancelButton: true,
        confirmButtonText: "Go to Login",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#DDA853",
        cancelButtonColor: "#777",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/auth/login");
        }
      });
      return;
    }
    setIsModalOpen(true);
  };

  if (!pet) {
    return <p className="text-center mt-20 text-red-500">Pet not found.</p>;
  }

  return (
    <section className="bg-[#FBF5DD] min-h-screen px-6 py-12 text-[#16404D]">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden md:flex">
        <img
          src={pet.image}
          alt={pet.name}
          className="h-96 w-full md:w-1/2 object-cover"
        />
        <div className="p-6 space-y-4 flex-1">
          <h2 className="text-3xl font-bold">{pet.name}</h2>
          <p>
            <strong>Age:</strong> {pet.age}
          </p>
          <p>
            <strong>Location:</strong> {pet.location}
          </p>
          <p>
            <strong>Category:</strong> {pet.category}
          </p>
          <p>
            <strong>Description:</strong> {pet.description}
          </p>
          <button
            onClick={handleAdoptClick}
            className="mt-4 px-6 py-2 bg-[#DDA853] text-white rounded hover:bg-[#c48b3d] transition"
          >
            Adopt
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-40 backdrop-blur-sm px-4">
          <div className="bg-[#FBF5DD] border border-[#DDA853] text-[#16404D] rounded-xl shadow-2xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-4 text-xl text-[#16404D] hover:text-red-500"
              title="Close"
            >
              &times;
            </button>

            <h3 className="text-2xl font-bold text-center mb-4">
              🐾 Adopt {pet.name}
            </h3>

            <form onSubmit={handleAdopt} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={user.displayName}
                  disabled
                  className="w-full bg-gray-100 border border-gray-300 px-4 py-2 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full bg-gray-100 border border-gray-300 px-4 py-2 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full border border-gray-300 px-4 py-2 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Address</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="w-full border border-gray-300 px-4 py-2 rounded-md"
                ></textarea>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded-md text-[#16404D] hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#DDA853] text-white rounded-md hover:bg-[#c99644] transition font-medium"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default PetDetails;
