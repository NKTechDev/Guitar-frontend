import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogIn, UserPlus, ArrowLeft } from "lucide-react";
import Login from "./Login";
import Register from "./Register";
import bg from '../assets/bg.jpg'; // Background image

const GuestPage = () => {
  const [view, setView] = useState("guest");

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" style={{ fontFamily: 'Winky Sans, sans-serif' }}>
      {/* 🎸 Optional Banner or Illustration */}
      <img
        src={bg} // optional logo
        alt="Guitar Illustration"
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Modal stays fixed on screen */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.5 }}
          className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white bg-cover bg-center p-10 rounded-xl shadow-xl z-50 w-80 sm:w-96 md:w-[500px] lg:w-[600px]"
          style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="text-center mb-6">
            <h2 className="text-3xl font-extrabold text-white relative z-10">
              Welcome to <span className="text-[#0057C1]">GITARRENLEHRER</span>
            </h2>
            <p className="text-gray-200 mt-4 text-lg relative z-10">
              To unlock the best music lessons and start your musical journey, please log in or register.
            </p>
          </div>

          {/* Professional message without buttons */}
          <div className="text-center mt-6">
            <p className="text-white text-lg font-medium relative z-10">
              Log in or register now to access the full range of music lessons and tutorials that will help you master your instrument.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Add your login and register views below this */}
      {view === "login" && (
        <div className="absolute top-0 left-0 w-full h-full bg-white flex items-center justify-center">
          <Login />
        </div>
      )}

      {view === "register" && (
        <div className="absolute top-0 left-0 w-full h-full bg-white flex items-center justify-center">
          <Register />
        </div>
      )}
    </div>
  );
};

export default GuestPage;
