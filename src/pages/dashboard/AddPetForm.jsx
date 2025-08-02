import { useState, useRef, useEffect, useContext } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import Select from "react-select";
import axios from "axios";
import * as Yup from "yup";
import { AuthContext } from "../../contexts/AuthContext/AuthContext"; // Import AuthContext

const petCategories = [
  { value: "Dog", label: "Dog" },
  { value: "Cat", label: "Cat" },
  { value: "Rabbit", label: "Rabbit" },
  { value: "Bird", label: "Bird" },
  { value: "Other", label: "Other" },
];

const validationSchema = Yup.object({
  name: Yup.string().required("Pet name is required"),
  age: Yup.string().required("Pet age is required"),
  location: Yup.string().required("Location is required"),
  description: Yup.string().required("Description is required"),
  category: Yup.object().required("Category is required"),
  image: Yup.string().required("Image is required"),
});

const AddPetForm = ({ isEditing = false, existingPet = null }) => {
  const { user } = useContext(AuthContext); // Get logged in user

  const [imageURL, setImageURL] = useState(existingPet?.image || "");
  const [uploading, setUploading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const pasteAreaRef = useRef(null);

  useEffect(() => {
    const handlePaste = (event) => {
      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.kind === "file") {
          const file = item.getAsFile();
          if (file && file.type.startsWith("image/")) {
            handleImageUpload(file);
            break;
          }
        }
      }
    };

    const pasteArea = pasteAreaRef.current;
    pasteArea?.addEventListener("paste", handlePaste);
    return () => pasteArea?.removeEventListener("paste", handlePaste);
  }, []);

  const handleImageUpload = async (file) => {
    const formData = new FormData();
    formData.append("image", file);
    setUploading(true);

    try {
      const res = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
        formData
      );
      const url = res.data.data.url;
      setImageURL(url);
    } catch (err) {
      console.error("Image upload failed", err);
      setSubmitMessage("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    // Compose pet data to submit
    const petData = {
      name: values.name,
      age: values.age,
      location: values.location,
      description: values.description,
      category: values.category.value,
      image: imageURL,
      adopted: existingPet?.adopted || false,
      userEmail: user?.email || "", // <-- Add logged in user's email here
    };

    try {
      if (isEditing && existingPet?._id) {
        await axios.put(`https://b11-a12-server-1.onrender.com/api/pets/${existingPet._id}`, petData);
        setSubmitMessage("Pet updated successfully!");
      } else {
        await axios.post("https://b11-a12-server-1.onrender.com/api/pets", {
          ...petData,
          adopted: false,
          createdAt: new Date().toISOString(),
        });
        setSubmitMessage("Pet added successfully!");
        resetForm();
        setImageURL("");
      }
    } catch (err) {
      console.error("Failed to submit pet", err);
      setSubmitMessage("Failed to submit pet");
    } finally {
      setSubmitting(false);
    }
  };

  const initialValues = {
    name: existingPet?.name || "",
    age: existingPet?.age || "",
    location: existingPet?.location || "",
    description: existingPet?.description || "",
    category: existingPet
      ? petCategories.find((opt) => opt.value === existingPet.category)
      : null,
    image: existingPet?.image || "",
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md" ref={pasteAreaRef}>
      <h2 className="text-2xl font-bold mb-4 text-center text-deepTeal">
        {isEditing ? "Update Pet" : "Add a Pet"}
      </h2>

      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, isSubmitting, values }) => (
          <Form className="space-y-4">
            {/* Pet Image Input */}
            <div>
              <label className="block font-semibold mb-1">Pet Image</label>
              <input
                type="text"
                placeholder="Paste image or link here (Ctrl+V)"
                value={imageURL}
                onChange={(e) => {
                  setImageURL(e.target.value);
                  setFieldValue("image", e.target.value);
                }}
                onPaste={async (e) => {
                  const items = e.clipboardData.items;
                  const imageItem = [...items].find((item) =>
                    item.type.startsWith("image/")
                  );
                  if (!imageItem) return;

                  const file = imageItem.getAsFile();
                  if (file) {
                    setUploading(true);
                    const formData = new FormData();
                    formData.append("image", file);

                    try {
                      const res = await axios.post(
                        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
                        formData
                      );
                      const url = res.data.data.url;
                      setImageURL(url);
                      setFieldValue("image", url);
                    } catch (err) {
                      console.error("Image upload failed", err);
                    } finally {
                      setUploading(false);
                    }
                  }
                }}
                className="border p-2 w-full rounded focus:outline-none"
              />
              {uploading && (
                <p className="text-sm text-gray-500">Uploading image...</p>
              )}
              {imageURL && imageURL.startsWith("http") && (
                <img
                  src={imageURL}
                  alt="Preview"
                  className="w-24 h-24 object-cover mt-2 rounded shadow"
                />
              )}
              <ErrorMessage
                name="image"
                component="p"
                className="text-red-500 text-sm"
              />
            </div>

            {/* Pet Name */}
            <div>
              <label className="block font-semibold mb-1">Pet Name</label>
              <Field name="name" className="border p-2 w-full rounded" />
              <ErrorMessage name="name" component="p" className="text-red-500 text-sm" />
            </div>

            {/* Pet Age */}
            <div>
              <label className="block font-semibold mb-1">Pet Age</label>
              <Field name="age" className="border p-2 w-full rounded" />
              <ErrorMessage name="age" component="p" className="text-red-500 text-sm" />
            </div>

            {/* Pet Category */}
            <div>
              <label className="block font-semibold mb-1">Category</label>
              <Select
                options={petCategories}
                onChange={(option) => setFieldValue("category", option)}
                value={values.category}
              />
              <ErrorMessage name="category" component="p" className="text-red-500 text-sm" />
            </div>

            {/* Pet Location */}
            <div>
              <label className="block font-semibold mb-1">Location</label>
              <Field name="location" className="border p-2 w-full rounded" />
              <ErrorMessage name="location" component="p" className="text-red-500 text-sm" />
            </div>

            {/* Pet Description */}
            <div>
              <label className="block font-semibold mb-1">Short Description</label>
              <Field
                name="description"
                as="textarea"
                className="border p-2 w-full rounded"
                rows={3}
              />
              <ErrorMessage name="description" component="p" className="text-red-500 text-sm" />
            </div>

            {/* Submit Button */}
            <div className="mt-4">
              <button
                type="submit"
                disabled={isSubmitting || uploading || !imageURL}
                className={`w-full px-4 py-2 rounded font-semibold transition 
                ${
                  isSubmitting || uploading || !imageURL
                    ? "bg-gray-400 text-white cursor-not-allowed"
                    : "bg-[#2CCDB7] text-white hover:bg-[#23b6a3]"
                }`}
              >
                {isSubmitting
                  ? "Submitting..."
                  : isEditing
                  ? "Update Pet"
                  : "Add Pet"}
              </button>
            </div>

            {/* Submission Message */}
            {submitMessage && (
              <p className="text-center mt-2 text-sm text-deepTeal font-semibold">
                {submitMessage}
              </p>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AddPetForm;
