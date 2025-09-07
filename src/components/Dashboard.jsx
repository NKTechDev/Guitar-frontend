import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../constant";
import CourseCard from "../components/Coursecard";

const Dashboard = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/get-all`);
        setCourses(res.data);
      } catch (err) {
        console.error("Failed to load courses:", err);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="p-6">
      {/* Filters */}
      <div
        className="flex items-center gap-4 flex-wrap mb-6 text-gray-900"
        style={{ fontFamily: "Winky Sans, sans-serif" }}
      >
        {/* Filter Buttons */}
        {["All", "Free", "Premium", "Beginner", "Intermediate", "Advanced"].map(
          (filter) => (
            <button
              key={filter}
              className="px-5 py-2 text-sm rounded-full border border-gray-300 bg-white hover:bg-blue-50 hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
            >
              {filter}
            </button>
          )
        )}

        {/* Recently Added Text */}
        <div className="ml-auto flex items-center gap-1 text-sm">
          <span className="text-gray-600 font-medium">Recently Added</span>
        </div>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <CourseCard key={index} course={course} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
