import React, { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Bell, ShoppingBag, UserCircle, Menu, X, LogIn, UserPlus, LogOut } from "lucide-react";
import { logout } from "../store/authSlice";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Topbar = ({ sidebarOpen, title, toggleSidebar }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  const toggleDropdown = () => setDropdownOpen((prev) => !prev);
  const handleLogout = () => {
    dispatch(logout());
    setDropdownOpen(false);
  };

  console.log(user)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex inter-text items-center md:ml-64 justify-between px-4 sm:px-6 py-3 sticky top-0 z-30 bg-[#1D75DD] shadow-md" >
      {/* Left */}
      <div className="flex items-center gap-4 min-w-max">
        <button className="md:hidden text-white" onClick={toggleSidebar}>
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <h2 className="hidden sm:block text-lg md:text-xl font-semibold text-white">{title}</h2>
      </div>

      {/* Right */}
      <div className="relative flex items-center gap-3 sm:gap-5">
        {/* Show icons if the user is logged in */}
        {user ? (
          <>
            <IconWrapper>
              <Bell className="w-6 h-6 text-white" />
            </IconWrapper>
            <IconWrapper>
              <ShoppingBag className="w-6 h-6 text-white" />
            </IconWrapper>

            <div className="relative" ref={dropdownRef}>
              <div onClick={toggleDropdown}>
                {/* Using Framer Motion for smooth animation on the profile image */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {user?.profileImage ? (
                    <img
                      src={user?.profileImage
                      }
                      alt="User Avatar"
                      className="w-9 h-9 rounded-full object-cover cursor-pointer border border-gray-200 shadow-sm"
                    />
                  ) : (
                    <UserCircle className="w-8 h-8 text-white cursor-pointer" />
                  )}
                </motion.div>
              </div>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-4"
                  >
                    <div className="space-y-3">
                      <div className="text-sm">
                        <p className="font-semibold">{user.username}</p>
                        <p className="text-gray-500">{user.email}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-lg hover:bg-gray-100 text-red-600 transition-all"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          // Show Login and Register buttons if the user is not logged in
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/login")}
              className="flex items-center cursor-pointer justify-center gap-2 text-white py-2 px-4 rounded-full w-full sm:w-auto bg-gradient-to-r from-[#00C9FF] to-[#0079D2] hover:from-[#0079D2] hover:to-[#00C9FF] transition-all"
            >
              <LogIn className="w-4 h-4" />
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="flex items-center cursor-pointer justify-center gap-2 text-white py-2 px-4 rounded-full w-full sm:w-auto bg-gradient-to-r from-[#00C9FF] to-[#0079D2] hover:from-[#0079D2] hover:to-[#00C9FF] transition-all"
            >
              <UserPlus className="w-4 h-4" />
              Register
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const IconWrapper = ({ children }) => (
  <div className="text-white hover:text-[#0046a3] transition-all cursor-pointer">
    {children}
  </div>
);

export default Topbar;
