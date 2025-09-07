import React,{useEffect} from "react";
import {
  Home,
  BookOpen,
  Compass,
  MessageSquare,
  Bell,
  ShoppingBag,
  UserCircle,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Crown } from "lucide-react"; // Import the Crown icon
import { useSelector, useDispatch } from "react-redux";
import { fetchUser } from "../store/authSlice"; // adjust path if needed


const NavItem = ({ icon, label, path, closeMobile, active }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(path);
    closeMobile?.(); // close mobile sidebar if available
  };

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-3 w-full text-left px-3 py-2 rounded-lg transition ${active
        ? "bg-white text-[#0057C1] font-semibold"
        : "hover:bg-white/20 text-white"
        }`}
    >
      {icon}
      <span className="text-sm">{label}</span>
    </button>
  );
};

const Sidebar = ({ mobileOpen, closeMobile }) => {
  const dispatch =useDispatch()
  const location = useLocation();
  const currentPath = location.pathname;
  const { user, loading } = useSelector((state) => state.auth);
  

   useEffect(() => {
      if (!user) {
        dispatch(fetchUser());
      }
    }, [dispatch, user]);

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex inter-text flex-col justify-between w-64 h-screen fixed left-0 top-0 bg-[#1D75DD] text-white px-5 py-2 z-30"
      >
        <SidebarContent user={user} currentPath={currentPath} />
      </div>

      {/* Mobile Sidebar with Transparent Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.5)] md:hidden">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="w-64 h-full bg-[#1D75DD] text-white px-5 py-6 absolute left-0 top-0 shadow-lg"
          >
            <div className="flex justify-end mb-4">
              <button onClick={closeMobile}>
                <X className="text-white w-6 h-6" />
              </button>
            </div>
            <SidebarContent currentPath={currentPath} closeMobile={closeMobile} />
          </motion.div>
        </div>
      )}
    </>
  );
};

const SidebarContent = ({ currentPath, user, closeMobile }) => (

  <>
    <div className="text-center ">
      <div className="w-12 h-12 mx-auto bg-white rounded-full flex items-center justify-center">
        <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[16px] border-l-transparent border-r-transparent border-b-[#0057C1]" />
      </div>
      <h1 className="text-sm font-semibold uppercase mt-2 tracking-wider leading-tight">
        GITARRENLEHRER<br />ONLINE
      </h1>
    </div>

    <div className="flex flex-col mt-5 gap-2 text-md font-medium">
      <p className="text-sm text-gray-200 uppercase pl-2">General</p>
      <NavItem
        icon={<Home className="w-4 h-4" />}
        label={user?.role === 'admin' ? 'Create Course' : 'Home'}
        path="/"
        active={currentPath === "/"}
        closeMobile={closeMobile}
      />
      <NavItem
        icon={<BookOpen className="w-4 h-4" />}
        label={user?.role === 'admin' ? 'Upload Lesson' : 'My Courses'}
        path={user?.role === 'admin' ? '/courses' : '/courses'}
        active={currentPath === (user?.role === 'admin' ? '/courses' : '/courses')}
        closeMobile={closeMobile}
      />
      <NavItem icon={<Compass className="w-4 h-4" />} label="Discover courses" path="/discover" active={currentPath === "/discover"} closeMobile={closeMobile} />
      <NavItem icon={<MessageSquare className="w-4 h-4" />} label="Feedback" path="/feedback" active={currentPath === "/feedback"} closeMobile={closeMobile} />

      <p className="text-sm text-gray-200 uppercase pt-4 pl-2">Support</p>
      <NavItem icon={<Bell className="w-4 h-4" />} label="Help Center" path="/help" active={currentPath === "/help"} closeMobile={closeMobile} />
      <NavItem icon={<ShoppingBag className="w-4 h-4" />} label="Settings" path="/settings" active={currentPath === "/settings"} closeMobile={closeMobile} />
      <NavItem icon={<UserCircle className="w-4 h-4" />} label="Contact us" path="/contact" active={currentPath === "/contact"} closeMobile={closeMobile} />
    </div>

    <div className="bg-white text-black rounded-lg px-4 py-5 mt-10 shadow-lg border border-[#0057C1] flex flex-col items-center">
      {/* Crown icon */}
      <div className="bg-[#FFCC00] w-8 h-8 rounded-full flex items-center justify-center -mt-8 mb-3">
        <Crown className="w-5 h-5 text-white" />
      </div>

      <h2 className="text-sm font-semibold text-center mb-2">Unlock Premium Access!</h2>
      <p className="text-xs text-gray-700 text-center mb-4">
        Take your guitar journey to the next level and access exclusive content.
      </p>
      <button className="w-full bg-[#FFCC00] text-white font-semibold text-xs py-2 rounded-md hover:bg-[#FFB700] transition-all">
        Upgrade now
      </button>
    </div>

  </>
);

export default Sidebar;
