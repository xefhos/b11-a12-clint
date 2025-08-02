import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const DonateModal = ({ campaign, setCampaign, onClose }) => {
  const [amount, setAmount] = useState("");

  const handleDonate = async () => {
    const donateAmount = parseFloat(amount);

    if (!donateAmount || donateAmount <= 0) {
      return Swal.fire({
        icon: "warning",
        title: "Invalid Amount",
        text: "Please enter a valid donation amount.",
      });
    }

    if (campaign.donatedAmount + donateAmount > campaign.maxDonation) {
      return Swal.fire({
        icon: "error",
        title: "Over Limit",
        text: "Donation exceeds the target amount.",
      });
    }

    try {
      await axios.patch(`https://b11-a12-server-1.onrender.com/api/donations/${campaign._id}/donate`, {
        amount: donateAmount,
      });

      // Update the local campaign state
      setCampaign(prev => ({
        ...prev,
        donatedAmount: prev.donatedAmount + donateAmount,
      }));

      onClose(); // Close the modal first

      // Show sweet success alert
      Swal.fire({
        icon: "success",
        title: "Thank You!",
        text: `You donated $${donateAmount.toFixed(2)} to ${campaign.petName}.`,
        confirmButtonColor: "#A6CDC6",
      });
    } catch (error) {
      console.error("Donation failed:", error);
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: "Donation failed. Please try again.",
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-[#16404D]/70 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div className="bg-[#FBF5DD] text-[#16404D] p-8 rounded-2xl w-full max-w-md shadow-2xl border border-[#DDA853] relative">
        <h3 className="text-2xl font-bold mb-6 text-center">
          Donate to <span className="text-[#DDA853]">{campaign.petName}</span>
        </h3>

        <input
          type="number"
          placeholder="Enter amount"
          className="w-full border border-[#A6CDC6] px-4 py-3 rounded-xl mb-6 text-lg focus:outline-none focus:ring-2 focus:ring-[#A6CDC6]"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="flex justify-between">
          <button
            onClick={onClose}
            className="bg-gray-300 text-[#16404D] px-6 py-3 rounded-xl hover:bg-gray-400 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleDonate}
            className="bg-[#A6CDC6] text-white px-6 py-3 rounded-xl hover:bg-[#7cb3ab] transition"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default DonateModal;
