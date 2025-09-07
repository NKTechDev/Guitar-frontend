import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchUser } from "../store/authSlice";
import { BASE_URL } from "../constant";

// Import other components
import Register from "./Register";
import ForgotPassword from "./Forgetpassword";
import logo from '../assets/bg.jpg'; // Add your logo file path

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [view, setView] = useState("login"); // login | register | forget
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [modal, setModal] = useState({ isOpen: false, message: "", isError: false });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${BASE_URL}/login`, formData);
      const accessToken = res.data.accessToken;
      const expiresIn = res.data.expiresIn || 30 * 24 * 60 * 60;
      const expirationTime = Date.now() + expiresIn * 1000;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("tokenExpiration", expirationTime);

      dispatch(fetchUser());
      setModal({ isOpen: true, message: "Login Successful! Redirecting...", isError: false });

      setTimeout(() => {
        setModal({ isOpen: false });
        navigate("/"); // Redirect to homepage
      }, 1500);
    } catch (error) {
      setModal({
        isOpen: true,
        message: error.response?.data?.message || "Login failed! Please try again.",
        isError: true,
      });
    }
  };

  return (
    <div className="flex items-center justify-center w-full min-h-[calc(100vh-4rem)]">
      <motion.div
        className="w-full max-w-md bg-white/40 backdrop-blur-md rounded-xl p-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* === CONDITIONAL RENDERING === */}
        {view === "login" && (
          <>
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
              Welcome Back 👋
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="email"
                name="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border border-gray-300 bg-white/70 focus:ring-2 focus:ring-[#0057C1] text-sm text-gray-700 text-center"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password *"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border border-gray-300 bg-white/70 focus:ring-2 focus:ring-[#0057C1] text-sm text-gray-700 text-center"
                required
              />
              <button
                type="submit"
                className="w-full p-3 bg-[#0057C1] text-white rounded-lg font-semibold hover:bg-[#0046a3] transition-all"
              >
                Login
              </button>
            </form>
            <div className="text-center text-sm text-gray-600 mt-4 space-y-2">
              <button onClick={() => setView("forget")} className="text-[#0057C1] hover:underline">
                Forgot Password?
              </button>
              <p>
                Don't have an account?{" "}
                <button onClick={() => setView("register")} className="text-[#0057C1] font-medium hover:underline">
                  Sign Up
                </button>
              </p>
            </div>
          </>
        )}

        {view === "register" && (
          <div>
            <button
              onClick={() => setView("login")}
              className="text-sm text-gray-600 hover:text-blue-600 mb-4"
            >
              ← Back to Login
            </button>
            <Register />
          </div>
        )}

        {view === "forget" && (
          <div>
            <button
              onClick={() => setView("login")}
              className="text-sm text-gray-600 hover:text-blue-600 mb-4"
            >
              ← Back to Login
            </button>
            <ForgotPassword />
          </div>
        )}
      </motion.div>

      {/* === MODAL === */}
      {modal.isOpen && (
  <motion.div
    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    <motion.div
      className="bg-white p-6 rounded-lg shadow-md text-center w-80"
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
    >
      {/* Round Logo */}
      <img src={logo} alt="Logo" className="mx-auto mb-4 w-16 h-16 rounded-full" /> {/* Logo */}
      <p className={`text-lg font-semibold ${modal.isError ? "text-red-600" : "text-green-600"}`}>
        {modal.message}
      </p>
    </motion.div>
  </motion.div>
)}

    </div>
  );
};

export default Login;
