import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import DonateModal from "./DonateModal";

const DonationDetails = () => {
  const { id } = useParams();
  const [campaign, setCampaign] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    axios
      .get(`https://b11-a12-server-1.onrender.com/api/donations/${id}`)
      .then((res) => setCampaign(res.data))
      .catch((err) => console.error("Error fetching campaign", err));
  }, [id]);

  if (!campaign) return <p className="text-center mt-10">Loading...</p>;

  const progress = ((campaign.donatedAmount || 0) / campaign.maxDonation) * 100;

  return (
    <div className="max-w-3xl mx-auto p-6 mt-10 bg-white rounded-2xl shadow-lg text-center">
      {/* Image now scaled to 75% width with fixed ratio */}
      <div className="w-3/4 mx-auto aspect-square overflow-hidden rounded-xl mb-6">
        <img
          src={campaign.image}
          alt={campaign.petName}
          className="w-full h-full object-cover"
        />
      </div>

      <h2 className="text-4xl font-bold text-gray-800 mb-2">
        {campaign.petName}
      </h2>
      <p className="text-lg text-gray-600 mb-6">
        Help {campaign.petName} get the care they need. Every bit counts.
      </p>

      <div className="w-3/4 mx-auto mb-6 text-left">
        <div className="bg-gray-200 h-4 rounded-full overflow-hidden">
          <div
            className="bg-[#A6CDC6] h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-gray-700 text-center">
          <span className="font-semibold">${campaign.donatedAmount || 0}</span> raised of{" "}
          <span className="font-semibold">${campaign.maxDonation}</span>
        </p>
      </div>

      <button
        onClick={() => setShowModal(true)}
        className="bg-[#DDA853] text-white px-6 py-3 rounded-xl hover:bg-[#c68d3e] transition"
      >
        Donate Now
      </button>

      {showModal && (
        <DonateModal
          campaign={campaign}
          setCampaign={setCampaign}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default DonationDetails;
