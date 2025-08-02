import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import AddPetForm from "./AddPetForm";

const UpdatePetForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [petData, setPetData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const res = await axios.get(`https://b11-a12-server-1.onrender.com/api/pets/${id}`);
        setPetData(res.data);
      } catch (err) {
        console.error("Failed to fetch pet:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPet();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!petData) return <p className="text-center mt-10">Pet not found</p>;

  return (
    <AddPetForm isEditing={true} existingPet={petData} />
  );
};

export default UpdatePetForm;
