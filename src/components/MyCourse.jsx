import React, { useEffect, useState } from "react";
import { PlayCircle, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { BASE_URL } from "../constant";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4 },
  }),
};

const MyCourses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/get-all`);
        setCourses(res.data);
      } catch (err) {
        console.error("Failed to load courses", err);
      }
    };
    fetchCourses();
  }, []);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="p-6 space-y-6 bg-gray-50 min-h-screen"
      style={{ fontFamily: 'Winky Sans, sans-serif' }}
    >
      {/* Header */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <PlayCircle className="w-6 h-6 text-blue-600" />
          <h3 className="text-md font-semibold text-gray-800">Continue Watching</h3>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-1">
          {courses.slice(0, 4).map((course, i) => (
            <motion.div
              key={course._id || i}
              custom={i}
              variants={fadeUp}
              className="bg-white rounded-xl w-56 shrink-0 shadow-sm border border-gray-200"
            >
              <div className="bg-gray-300 h-32 rounded-t-xl relative">
                <button className="absolute inset-0 flex items-center justify-center hover:bg-black/10 transition">
                  <PlayCircle className="w-9 h-9 text-white opacity-90" />
                </button>
              </div>
              <div className="p-3">
                <p className="text-xs text-gray-400 mb-1">07:23 / 11:00</p>
                <h4 className="text-sm font-semibold text-gray-800">
                  {course.title}
                </h4>
                <p className="text-xs text-gray-400">CHAPTER 3 • Lesson 1</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Filter Buttons */}
      <motion.div
        variants={fadeUp}
        custom={1}
        className="flex justify-between items-center flex-wrap gap-4"
      >
        <div className="flex gap-2 flex-wrap justify-center sm:justify-start">
          {['All', 'Not Started', 'In progress', 'Completed'].map((status) => (
            <button
              key={status}
              className="text-sm px-4 py-2 bg-white border border-gray-300 rounded-full hover:bg-blue-100 transition font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {status}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 text-sm bg-white px-4 py-2 rounded-full border border-gray-300 cursor-pointer shadow-sm hover:bg-gray-100 transition-all">
          <span>Recently Added</span>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </div>
      </motion.div>

      {/* Courses List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {courses.map((course, i) => (
          <motion.div
            key={course._id || i}
            variants={fadeUp}
            custom={i}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 hover:shadow-md transition"
          >
            <div className="bg-gray-200 h-36 rounded-md mb-3" />
            <span className="inline-block text-[11px] text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded-full mb-2 font-medium">
              In Progress
            </span>
            <h4 className="text-sm font-semibold text-gray-800 mb-1">{course.title}</h4>
            <p className="text-xs text-gray-500 mb-2">3 / 10 lessons</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `30%` }} />
            </div>
            <div className="flex justify-end">
              <button className="text-sm px-4 py-2 bg-[#2563eb] hover:bg-[#1e4fc3] text-white font-semibold rounded-full transition">
                Open Course
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default MyCourses;
