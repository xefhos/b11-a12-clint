import { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const AddDonationCampaign = () => {
  const [petName, setPetName] = useState('');
  const [image, setImage] = useState('');
  const [maxDonation, setMaxDonation] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();

    if (!petName || !image || !maxDonation) {
      Swal.fire({
        icon: 'error',
        title: 'Required fields missing',
        text: 'Please fill in pet name, image URL, and max donation amount.',
        confirmButtonColor: '#DDA853',
      });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('https://b11-a12-server-1.onrender.com/api/donations', {
        petName,
        image,
        maxDonation: Number(maxDonation),
        location,
        description,
        createdAt: new Date().toISOString(),
      });
      

      Swal.fire({
        icon: 'success',
        title: 'Campaign Created',
        text: `Campaign for ${petName} added successfully!`,
        confirmButtonColor: '#DDA853',
      });

      // Clear form
      setPetName('');
      setImage('');
      setMaxDonation('');
      setLocation('');
      setDescription('');
    } catch (error) {
      console.error('Error creating campaign:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to create campaign. Please try again later.',
        confirmButtonColor: '#DDA853',
      });
    }

    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-6 text-[#16404D]">Add New Donation Campaign</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium text-[#16404D]">Pet Name *</label>
          <input
            type="text"
            value={petName}
            onChange={e => setPetName(e.target.value)}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#A6CDC6]"
            placeholder="Enter pet name"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-[#16404D]">Image URL *</label>
          <input
            type="url"
            value={image}
            onChange={e => setImage(e.target.value)}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#A6CDC6]"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-[#16404D]">Maximum Donation Amount *</label>
          <input
            type="number"
            min="1"
            value={maxDonation}
            onChange={e => setMaxDonation(e.target.value)}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#A6CDC6]"
            placeholder="1000"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-[#16404D]">Location</label>
          <input
            type="text"
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#A6CDC6]"
            placeholder="City or region"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-[#16404D]">Description</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#A6CDC6]"
            rows="4"
            placeholder="Write a brief description"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#DDA853] text-white py-3 rounded hover:bg-[#c48b3d] transition disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Campaign'}
        </button>
      </form>
    </div>
  );
};

export default AddDonationCampaign;
