import { useContext, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from "axios";
import * as Yup from "yup";
import Swal from "sweetalert2";

// 💡 imgbb API key (you must replace this with your actual key!)
const imgbbApiKey = "YOUR_IMGBB_API_KEY";

const CreateDonationCampaign = () => {
  const { user } = useContext(AuthContext);
  const [submitting, setSubmitting] = useState(false);

  const initialValues = {
    petName: "",
    imageFile: null,
    maxDonation: "",
    location: "",
    description: "",
  };

  const validationSchema = Yup.object({
    petName: Yup.string().required("Pet name is required"),
    imageFile: Yup.mixed().required("Pet image is required"),
    maxDonation: Yup.number().required("Maximum donation amount is required"),
    location: Yup.string().required("Location is required"),
    description: Yup.string().required("Description is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      setSubmitting(true);

      // ✅ Upload image to imgbb
      const formData = new FormData();
      formData.append("image", values.imageFile);

      const imgbbRes = await axios.post(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, formData);
      const imageUrl = imgbbRes.data?.data?.url;
      if (!imageUrl) throw new Error("Image upload failed");

      // 🐾 Prepare campaign data
      const newCampaign = {
        petName: values.petName,
        image: imageUrl,
        maxDonation: Number(values.maxDonation),
        location: values.location,
        shortDescription: values.description.slice(0, 100),
        longDescription: values.description,
        lastDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        creatorEmail: user?.email || "anonymous@example.com",
      };

      // ✅ Post to backend
      const res = await axios.post("https://b11-a12-server-1.onrender.com/api/donations", newCampaign);

      // 🎉 Show success
      Swal.fire({
        icon: "success",
        title: "Campaign Created",
        text: "Your donation campaign has been successfully created!",
      });

      resetForm();
    } catch (err) {
      console.error("❌ Error creating donation campaign:", err.response?.data || err.message);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to create donation campaign. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 px-6 py-10 bg-white shadow-2xl rounded-3xl">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        🐾 Create Donation Campaign
      </h2>

      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ setFieldValue }) => (
          <Form className="space-y-6">
            {/* Pet Name */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">Pet Name</label>
              <Field
                name="petName"
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400"
              />
              <ErrorMessage name="petName" component="div" className="text-sm text-red-500 mt-1" />
            </div>

            {/* Image File Upload */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">Pet Image</label>
              <input
                name="imageFile"
                type="file"
                accept="image/*"
                onChange={(e) => setFieldValue("imageFile", e.target.files[0])}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
              <ErrorMessage name="imageFile" component="div" className="text-sm text-red-500 mt-1" />
            </div>

            {/* Max Donation */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">Max Donation Amount ($)</label>
              <Field
                name="maxDonation"
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400"
              />
              <ErrorMessage name="maxDonation" component="div" className="text-sm text-red-500 mt-1" />
            </div>

            {/* Location */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">Location</label>
              <Field
                name="location"
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400"
              />
              <ErrorMessage name="location" component="div" className="text-sm text-red-500 mt-1" />
            </div>

            {/* Description */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">Description</label>
              <Field
                name="description"
                as="textarea"
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400"
              />
              <ErrorMessage name="description" component="div" className="text-sm text-red-500 mt-1" />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-3 text-white text-lg font-semibold rounded-lg transition
                ${submitting ? "bg-gray-400 cursor-not-allowed" : "bg-teal-500 hover:bg-teal-600"}`}
            >
              {submitting ? "Creating Campaign..." : "Create Campaign"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CreateDonationCampaign;
