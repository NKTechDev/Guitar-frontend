import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../constant";

const CourseLessonUploader = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [searchText, setSearchText] = useState("");
  const [form, setForm] = useState({ title: "" });
  const [video, setVideo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [pdfs, setPdfs] = useState([]);
  const [audios, setAudios] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/get-all`);
        setCourses(res.data);
        setFilteredCourses(res.data);
      } catch (err) {
        setMessage({ text: "Failed to load courses", type: "error" });
      }
    };
    fetchCourses();
  }, []);

  const handleCourseSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);
    const filtered = courses.filter((course) =>
      course.title.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredCourses(filtered);
  };

  const handleCourseSelect = (course) => {
    setSelectedCourse(course._id);
    setSearchText(course.title);
    setFilteredCourses([]);
  };

  const handlePdfChange = (e) => {
    setPdfs((prev) => [...prev, ...Array.from(e.target.files)]);
  };

  const handleAudioChange = (e) => {
    setAudios((prev) => [...prev, ...Array.from(e.target.files)]);
  };

  const resetForm = () => {
    setForm({ title: "" });
    setVideo(null);
    setThumbnail(null);
    setPdfs([]);
    setAudios([]);
    setSearchText("");
    setSelectedCourse("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCourse || !form.title || !thumbnail) {
      setMessage({ text: "All fields except PDFs/audios are required", type: "error" });
      return;
    }

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("selectedCourse", selectedCourse);
    formData.append("thumbnail", thumbnail);
    if (video) formData.append("video", video);
    pdfs.forEach((file) => formData.append("pdfs", file));
    audios.forEach((file) => formData.append("audios", file));

    try {
      setLoading(true);
      setProgress(0);
      const response = await axios.post(`${BASE_URL}/lessons`, formData, {
        onUploadProgress: (event) => {
          const percent = Math.round((event.loaded * 100) / event.total);
          setProgress(percent);
        },
      });

      if (response.status === 201) {
        setMessage({ text: "🎉 Lesson uploaded successfully!", type: "success" });
        resetForm();
        setTimeout(() => setProgress(0), 1000);
      } else {
        setMessage({ text: "❌ Upload failed. Try again.", type: "error" });
      }
    } catch (err) {
      console.error(err);
      setMessage({ text: "❌ Error uploading lesson", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-5 mb-16 bg-white border border-gray-200 shadow-xl rounded-2xl overflow-hidden">
      <div className="bg-[#1D75DD] py-6 px-8">
        <h2 className="text-2xl font-bold text-white">🎸 Upload a New Guitar Lesson</h2>
        <p className="text-sm text-blue-100 mt-1">
          Upload videos, PDFs, and audio to enrich your guitar course.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        {message.text && (
          <div
            className={`text-sm px-4 py-3 rounded-md font-medium ${
              message.type === "error"
                ? "bg-red-100 text-red-700 border border-red-300"
                : "bg-green-100 text-green-700 border border-green-300"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="relative">
          <label className="block text-sm font-semibold text-gray-800 mb-1">Select Course</label>
          <input
            type="text"
            placeholder="Start typing course title..."
            value={searchText}
            onChange={handleCourseSearch}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D75DD]"
          />
          {filteredCourses.length > 0 && (
            <ul className="absolute z-10 bg-white border border-gray-200 w-full rounded-md max-h-40 overflow-auto shadow-md mt-1">
              {filteredCourses.map((course) => (
                <li
                  key={course._id}
                  onClick={() => handleCourseSelect(course)}
                  className="px-4 py-2 text-sm hover:bg-blue-50 cursor-pointer"
                >
                  {course.title}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Lesson Title</label>
          <input
            type="text"
            placeholder="e.g. Fingerstyle Basics"
            value={form.title}
            onChange={(e) => setForm({ title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D75DD]"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Lesson Thumbnail</label>
          {thumbnail && (
            <div className="aspect-video overflow-hidden rounded-md border mb-2">
              <img
                src={URL.createObjectURL(thumbnail)}
                alt="Thumbnail Preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setThumbnail(e.target.files[0])}
            className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-white file:bg-[#1D75DD] hover:file:bg-blue-800"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Video File</label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files[0])}
            className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-white file:bg-[#1D75DD] hover:file:bg-blue-800"
          />
          {video && (
            <video
              controls
              className="w-full rounded-md border mt-2"
              src={URL.createObjectURL(video)}
            />
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">PDF Files (Optional)</label>
          <input
            type="file"
            accept="application/pdf"
            multiple
            onChange={handlePdfChange}
            className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-white file:bg-[#1D75DD] hover:file:bg-blue-800"
          />
          {pdfs.length > 0 && (
            <ul className="mt-2 text-sm text-gray-700 list-disc list-inside">
              {pdfs.map((file, idx) => (
                <li key={idx}>{file.name}</li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Audio Files (Optional)</label>
          <input
            type="file"
            accept="audio/*"
            multiple
            onChange={handleAudioChange}
            className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-white file:bg-[#1D75DD] hover:file:bg-blue-800"
          />
          {audios.length > 0 && (
            <ul className="mt-2 text-sm text-gray-700 list-disc list-inside">
              {audios.map((file, idx) => (
                <li key={idx}>{file.name}</li>
              ))}
            </ul>
          )}
        </div>

        {progress > 0 && (
          <div className="w-full bg-gray-100 rounded-full h-2.5 mb-4">
            <div
              className="bg-[#1D75DD] h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white py-3 px-4 rounded-xl font-medium transition-all ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#1D75DD] hover:bg-blue-800"
          }`}
        >
          {loading ? "Uploading..." : "🎶 Upload Guitar Lesson"}
        </button>
      </form>
    </div>
  );
};

export default CourseLessonUploader;
