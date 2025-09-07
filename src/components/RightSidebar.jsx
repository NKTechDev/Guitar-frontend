import React from "react";
import { motion } from "framer-motion";
import { PlayCircle, BookOpen } from "lucide-react";


const RightSidebar = () => {
  const progress = 80; // percentage completed
  const timeTracked = "34h 25m";

  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress / 100);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <div className="w-full  flex flex-col gap-6" style={{ fontFamily: 'Roboto, sans-serif' }}>
      {/* Progress Widget */}
      <motion.div
        className="flex items-center justify-between "
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={1}
      >
        <h3 className="text-lg font-semibold flex items-center gap-2 text-gray-800">
          <PlayCircle className="w-6 h-6 text-[#1D75DD]" /> Progress
        </h3>
      </motion.div>
      <div className="bg-white rounded-xl p-5 shadow-sm">


        {/* Circular Progress */}
        <div className="flex justify-center mb-6">
          <div className="relative w-28 h-28">
            <svg className="w-full h-full rotate-[-90deg]">
              <circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="8"
              />
              <circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="#2563EB"
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-lg font-bold text-[#1D75DD]">{progress}%</div>
              <div className="text-xs text-gray-500 font-medium">{timeTracked}</div>
            </div>
          </div>
        </div>

        {/* Status Bars */}
        <div className="space-y-2 text-xs font-bold text-gray-700">
          <div className="flex justify-between">
            <span>Active Courses</span>
            <span>10</span>
          </div>
          <div className="flex justify-between">
            <span>Not Started</span>
            <span>0%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gray-400 h-2 rounded-full w-[0%]" />
          </div>

          <div className="flex justify-between">
            <span>In Progress</span>
            <span>20%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-yellow-400 h-2 rounded-full w-[20%]" />
          </div>

          <div className="flex justify-between">
            <span>Completed</span>
            <span>80%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full w-[80%]" />
          </div>
        </div>
      </div>

      {/* Calendar Widget */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-semibold text-gray-800">February 2025</h3>
        </div>
        <div className="grid grid-cols-7 gap-1 text-xs text-gray-500">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
            <div key={d} className="text-center font-medium">{d}</div>
          ))}
          {[...Array(29)].map((_, i) => (
            <div
              key={i}
              className={`text-center py-1 rounded ${i === 8 ? "bg-[#1D75DD] text-white font-semibold" : "hover:bg-blue-50"
                }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Task Card */}
      <div className="bg-[#1D75DD] text-white rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-semibold mb-3">Google Ads.</h3>
        <div className="flex gap-2">
          {["D", "G"].map((initial, i) => (
            <div
              key={i}
              className="w-8 h-8 bg-orange-500 text-white font-bold text-sm rounded-full flex items-center justify-center border-2 border-white shadow"
              title={`Participant ${initial}`}
            >
              {initial}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
