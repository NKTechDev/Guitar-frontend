import React from "react";
import { Star, Search, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const CourseCard = ({ course, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.05 }}
    className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all p-5"
  >
    {/* Course Thumbnail */}
    <div className="h-52 rounded-lg overflow-hidden mb-4 bg-gray-100">
      {course.thumbnailUrl ? (
        <img
          src={course.thumbnailUrl}
          alt={course.title}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-sm text-gray-400">
          No Thumbnail
        </div>
      )}
    </div>

    {/* Title and rating row */}
    <div className="flex justify-between items-center mb-1">
      <h3 className="text-base font-semibold text-gray-900 truncate" title={course.title}>{course.title}</h3>
      <div className="flex gap-1 text-[#0057C1]">
        {[...Array(course.rating || 0)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-[#0057C1] stroke-[#0057C1]" />
        ))}
      </div>
    </div>

    {/* Author */}
    <p className="text-sm text-gray-500 mb-2">by {course.author}</p>

    {/* Price */}
    <div className="text-md font-bold text-gray-800 mb-4">{course.price}</div>

    {/* Buttons */}
    <div className="flex gap-2">
      <button className="flex items-center justify-center gap-2 flex-1 text-sm font-medium py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition">
        <Search className="w-4 h-4" />
        Learn More
      </button>
      <button className="flex items-center justify-center gap-2 flex-1 text-sm font-medium py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
        <ShoppingCart className="w-4 h-4" />
        Buy
      </button>
    </div>
  </motion.div>
);

export default CourseCard;