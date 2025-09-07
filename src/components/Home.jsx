import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PlayCircle, BookOpen } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "../store/authSlice"; // adjust path if needed
import GuestPage from "./GuestPage";
import RightSidebar from "./RightSidebar";

const dummyVideos = [
  { title: "Basic Jazz Guitar Course", chapter: "CHAPTER 3", lesson: "Lesson 1", time: "07:23 / 11:00" },
  { title: "Basic Jazz Guitar Course", chapter: "CHAPTER 3", lesson: "Lesson 1", time: "07:23 / 11:00" },
  { title: "Basic Jazz Guitar Course", chapter: "CHAPTER 3", lesson: "Lesson 1", time: "07:23 / 11:00" },
  { title: "Basic Jazz Guitar Course", chapter: "CHAPTER 3", lesson: "Lesson 1", time: "07:23 / 11:00" },

];

const dummyCourses = [
  { title: "Basic Course Solo Playing", lessons: "3/10 lessons", progress: 30 },
  { title: "Basic Course Solo Playing", lessons: "3/10 lessons", progress: 30 },
  { title: "Basic Course Solo Playing", lessons: "3/10 lessons", progress: 30 },
];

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

const Home = () => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      dispatch(fetchUser());
    }
  }, [dispatch, user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-sm text-gray-500">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <GuestPage />;
  }

  return (
    <div
      className="flex flex-col lg:flex-row gap-6 p-6 bg-gray-50 min-h-screen"
      style={{ fontFamily: 'Roboto, sans-serif' }}
    >
      {/* LEFT: Main Dashboard Content */}
      <div className="flex-1 space-y-10 lg:w-2/3"> {/* Ensures the left side takes up 2/3 on large screens */}
        {/* Continue Watching */}
        <section>
          <motion.div
            className="flex items-center justify-between mb-3"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <h3 className="text-lg font-semibold flex items-center gap-2 text-gray-800">
              <PlayCircle className="w-6 h-6 text-blue-600" /> Continue Watching
            </h3>
          </motion.div>
          <div className="flex gap-4 overflow-x-auto pb-1">
            {dummyVideos.map((video, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-lg w-60 shrink-0 shadow hover:shadow-md transition-all"
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                custom={i + 2}
              >
                <div className="bg-gray-300 h-36 rounded-t-lg relative">
                  <button className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition">
                    <PlayCircle className="w-10 h-10 text-white opacity-90" />
                  </button>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500 mb-1">{video.time}</p>
                  <h4 className="text-sm font-semibold text-gray-800">{video.title}</h4>
                  <p className="text-xs text-gray-400">
                    {video.chapter} • {video.lesson}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <motion.div
            className="flex items-center justify-between mb-3"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            custom={6}
          >
            <h3 className="text-lg font-semibold flex items-center gap-2 text-gray-800">
              <BookOpen className="w-6 h-6 text-[#1D75DD]" />
              My Courses
            </h3>
            <a href="#" className="text-sm text-[#1D75DD] font-medium hover:underline">
              View All
            </a>
          </motion.div>

          {/* Flex/Grid Layout for Courses - One course per row */}
          <div className="space-y-4 md:space-y-0 md:grid md:grid-cols-1 gap-4">
            {dummyCourses.map((course, i) => (
              <motion.div
                key={i}
                className="bg-white flex items-center justify-between rounded-xl px-5 py-4 shadow-sm hover:shadow-md transition"
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                custom={7 + i}
              >
                <div className="flex items-center gap-4 w-full">
                  {/* Increased Thumbnail Image Size */}
                  <div className="w-24 h-20 bg-gray-300 rounded-md overflow-hidden">
                    <img
                      src="https://i.ibb.co/X5v8Vgd/guitar-thumbnail.jpg"
                      alt="Course Thumbnail"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col w-full">
                    <h4 className="font-medium text-sm text-gray-900">{course.title}</h4>
                    <p className="text-xs text-gray-500 mb-1">{course.lessons}</p>

                    {/* Slimmer Progress Bar */}
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#1D75DD] h-2 rounded-full"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Shrinkable View Course Button */}
                <button className="bg-[#1D75DD] text-white text-xs ml-2 px-2 py-2 rounded hover:bg-blue-700 transition whitespace-nowrap md:shrink-0">
                  View Course
                </button>
              </motion.div>
            ))}
          </div>
        </section>



      </div>

      {/* RIGHT SIDEBAR */}
      <div className="lg:w-1/4 flex-shrink-0">
        <RightSidebar />
      </div>
    </div>
  );
};

export default Home;
