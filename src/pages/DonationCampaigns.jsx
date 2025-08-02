import { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


const DonationCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef();

  const fetchCampaigns = async (pageNum) => {
    try {
      const res = await axios.get(
        `https://b11-a12-server-1.onrender.com/api/donations?page=${pageNum}&limit=6`
      );
      const newCampaigns = res.data;
      if (newCampaigns.length === 0 || newCampaigns.length < 6) {
        setHasMore(false);
      }
      setCampaigns((prev) => [...prev, ...newCampaigns]);
    } catch (err) {
      console.error("Failed to fetch donations", err);
    }
  };


  useEffect(() => {
    fetchCampaigns(page);
  }, [page]);

  const lastCardRef = useCallback(
    (node) => {
      if (!hasMore) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setPage((prev) => prev + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [hasMore]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-10">Donation Campaigns</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((campaign, index) => {
          const isLast = campaigns.length === index + 1;
          return (
            <div
              key={campaign._id}
              ref={isLast ? lastCardRef : null}
              className="bg-white rounded-2xl shadow-md overflow-hidden border border-[#DDA853]"
            >
              <img
                src={campaign.image}
                alt={campaign.petName}
                className="w-full aspect-square object-cover"
              />
              <div className="p-4 space-y-2">
                <h3 className="text-xl font-semibold">{campaign.petName}</h3>
                <p>
                  <strong>Max Donation:</strong> ${campaign.maxDonation}
                </p>
                <p>
                  <strong>Donated:</strong> ${campaign.donatedAmount || 0}
                </p>
                <Link to={`/donations/${campaign._id}`}>
                  <button className="mt-2 bg-[#DDA853] text-white px-4 py-2 rounded hover:bg-[#c68d3e] w-full">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      {!hasMore && (
        <p className="text-center text-gray-500 mt-6">No more campaigns.</p>
      )}
    </div>
  );
};

export default DonationCampaigns;
