import React, { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../constant";

const CourseCreateForm = () => {
  const [thumbnail, setThumbnail] = useState(null);
  const [avatar, setAvatar] = useState(null);
  const [form, setForm] = useState({
    title: "",
    price: "",
    author: "",
  });

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) setThumbnail(file);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) setAvatar(file);
  };

  const resetForm = () => {
    setForm({ title: "", price: "", author: "" });
    setThumbnail(null);
    setAvatar(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.price || !form.author || !thumbnail || !avatar) {
      setAlert({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    setLoading(true);
    setAlert({ type: "", message: "" });

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("price", form.price);
    formData.append("author", form.author);
    formData.append("thumbnail", thumbnail);
    formData.append("avatar", avatar);

    try {
      const response = await axios.post(`${BASE_URL}/create-course`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setAlert({ type: "success", message: "🎉 Course published successfully!" });
      resetForm();
    } catch (error) {
      const msg =
        error?.response?.data?.error || "Something went wrong while creating the course.";
      setAlert({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-5 mb-16 bg-white border border-gray-200 shadow-xl rounded-2xl overflow-hidden">
      <div className="bg-[#1D75DD] py-6 px-8">
        <h2 className="text-2xl font-bold text-white">🎸 Create a New Guitar Course</h2>
        <p className="text-sm text-blue-100 mt-1">
          Share your guitar skills by creating a course for learners worldwide. Upload course materials, pricing, and details below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
       

        {/* Thumbnail */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course Thumbnail <span className="text-red-500">*</span>
          </label>
          <div className="aspect-video bg-gray-50 border-2 border-dashed border-[#1D75DD] rounded-lg flex items-center justify-center overflow-hidden mb-4">
            {thumbnail ? (
              <img
                src={URL.createObjectURL(thumbnail)}
                alt="Thumbnail"
                className="object-cover w-full h-full"
              />
            ) : (
              <span className="text-gray-400 text-sm">Click to upload guitar course thumbnail</span>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            required
            onChange={handleThumbnailChange}
            className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-white file:bg-[#1D75DD] hover:file:bg-blue-800"
          />
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D75DD] focus:outline-none"
            placeholder="e.g. Beginner Acoustic Guitar Essentials"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Price (AUD) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D75DD] focus:outline-none"
            placeholder="e.g. 49.99"
          />
        </div>

        {/* Author */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Instructor Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="author"
            value={form.author}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D75DD] focus:outline-none"
            placeholder="e.g. Carlos Santana"
          />
        </div>

        {/* Avatar Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Instructor Avatar <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full border border-gray-300 overflow-hidden bg-gray-100">
              {avatar ? (
                <img
                  src={URL.createObjectURL(avatar)}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                  No Avatar
                </div>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              required
              onChange={handleAvatarChange}
              className="text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-white file:bg-[#1D75DD] hover:file:bg-blue-800"
            />
          </div>
        </div>

         {/* Alert Message */}
         {alert.message && (
          <div
            className={`text-sm px-4 py-3 rounded-md font-medium ${
              alert.type === "error"
                ? "bg-red-100 text-red-700 border border-red-300"
                : "bg-green-100 text-green-700 border border-green-300"
            }`}
          >
            {alert.message}
          </div>
        )}

        {/* Submit */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white py-3 px-4 rounded-xl font-medium transition-all ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#1D75DD] hover:bg-blue-800"
            }`}
          >
            {loading ? "Publishing..." : "🎶 Publish Guitar Course"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CourseCreateForm;
