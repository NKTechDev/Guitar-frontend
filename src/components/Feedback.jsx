import React from "react";
import { Paperclip, Send, Search, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const messages = [
  { date: "Feedback 21.01.2025", time: "04:35 PM", typing: false },
  { date: "Feedback 24.02.2025", time: "05:51 PM", typing: true },
  { date: "Feedback 21.01.2025", time: "04:35 PM", typing: false },
  { date: "Feedback 21.01.2025", time: "04:35 PM", typing: false },
];

const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4 },
  }),
};

const Feedback = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="flex flex-col lg:flex-row h-[calc(100vh-4rem)] bg-gray-50"
      style={{ fontFamily: 'Winky Sans, sans-serif' }}
    >
      {/* LEFT SIDEBAR */}
      <aside className="w-full lg:w-80 border-r border-gray-200 bg-white p-4 space-y-4 shadow-sm lg:block">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">Feedback</h2>
          <div className="flex items-center gap-1 text-sm text-gray-500 cursor-pointer">
            <span>Entries</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search for feedback..."
            className="w-full border border-gray-300 rounded-md pl-10 pr-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </div>

        {/* Message List */}
        <div className="overflow-y-auto space-y-3 max-h-[calc(100vh-12rem)] pr-1">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="border border-gray-200 rounded-lg p-3 bg-white shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <p className="text-sm font-medium text-gray-800">{msg.date}</p>
              <div className="flex justify-between items-center text-xs text-gray-500 mt-1">
                <span>{msg.typing ? "Bernd is typing..." : "Hey Jane, nice work!"}</span>
                <span>{msg.time}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </aside>

      {/* RIGHT PANEL */}
      <main className="flex-1 flex flex-col p-4 bg-gray-50">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          custom={0.1}
          className="flex items-center gap-2 border-b border-gray-200 pb-3 mb-4"
        >
          <div className="bg-blue-100 p-1.5 rounded-full">
            <Paperclip className="w-4 h-4 text-blue-600" />
          </div>
          <h3 className="text-sm font-medium text-gray-800">Feedback 24.02.2025</h3>
          <span className="text-xs text-gray-500">Bernd is typing...</span>
        </motion.div>

        {/* Chat Content */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-2">
          {/* Jane */}
          <motion.div variants={fadeUp} custom={0.2} className="space-y-1">
            <p className="text-right text-xs text-gray-500">Today, Feb 24</p>
            <div className="flex justify-end">
              <div className="max-w-xs bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none text-sm shadow">
                Hey Bernd! Here's my video playing through a basic IV-I progression. Let me know your feedback!
              </div>
            </div>
            <div className="flex justify-end">
              <img
                src="https://i.ibb.co/X5v8Vgd/guitar-thumbnail.jpg"
                alt="guitar demo"
                className="w-40 h-28 rounded-md object-cover mt-1"
              />
            </div>
          </motion.div>

          {/* Bernd */}
          <motion.div variants={fadeUp} custom={0.3} className="flex items-start gap-3">
            <img
              src="https://randomuser.me/api/portraits/men/65.jpg"
              className="w-8 h-8 rounded-full object-cover"
              alt="Bernd"
            />
            <div className="max-w-md bg-gray-100 text-sm text-gray-800 p-3 rounded-2xl rounded-tl-none shadow">
              Hey Jane, nice work! Your chord transitions are coming along well. I’d suggest taking a bit longer to really establish the resolution. Keep going, you're making great progress! 🎸
            </div>
          </motion.div>
        </div>

        {/* Input - Make responsive */}
        <form className="border-t border-gray-200 mt-4 pt-3 flex items-center gap-3 bg-white">
          <label className="flex items-center gap-2 text-sm text-blue-600 cursor-pointer">
            <Paperclip className="w-4 h-4" />
            <span>Click to upload</span>
            <input type="file" hidden />
          </label>
          <input
            type="text"
            placeholder="Type a message here..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button type="submit" className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </main>
    </motion.div>
  );
};

export default Feedback;
