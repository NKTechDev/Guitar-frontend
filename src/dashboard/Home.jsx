import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Homedash from "../components/Home";
import { useSelector } from "react-redux";
import CourseCreateForm from "../components/CourseCreate";

function Home() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user } = useSelector((state) => state.auth);

    return (
        <div className="flex flex-col md:flex-row font-sans text-gray-900">
            {/* Sidebar - Visible on large screens, hidden on mobile */}
            <Sidebar
                mobileOpen={sidebarOpen}
                closeMobile={() => setSidebarOpen(false)}
                className="md:block hidden" // This keeps the sidebar visible on large screens
            />

            <div className="flex-1  min-h-screen bg-gray-100">
                {/* Topbar - Mobile and Desktop */}
                <Topbar
                    title={`Welcome, ${user?.username || 'Dear User'}`}
                    sidebarOpen={sidebarOpen}
                    toggleSidebar={() => setSidebarOpen(prev => !prev)}
                />

                {/* Main Content */}
                <div className={`md:ml-64 ${sidebarOpen ? 'ml-64' : ''}`}>
                    {user?.role === 'admin' ? (
                        <CourseCreateForm /> // Replace with your actual course creation component
                    ) : (
                        <Homedash />
                    )}
                </div>

            </div>

            {/* Mobile Sidebar Toggle Button */}
            <div className="md:hidden fixed top-0 left-0 p-4 z-10">
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="text-gray-600 focus:outline-none"
                >
                    {sidebarOpen ? "Close Sidebar" : "Open Sidebar"}
                </button>
            </div>
        </div>
    );
}

export default Home;