import React, { useState } from "react";
import {
  User,
  Lock,
  Bell,
  CreditCard,
  LogOut,
  ImagePlus,
} from "lucide-react";

const Settings = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row font-sans text-gray-900" style={{ fontFamily: 'Winky Sans, sans-serif' }}>
      {/* Mobile Sidebar Toggle Button */}
      <div className="lg:hidden fixed top-0 left-0 p-4 z-10">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-gray-600 focus:outline-none"
        >
          {sidebarOpen ? "Close Sidebar" : "Open Sidebar"}
        </button>
      </div>

      {/* LEFT SIDEBAR */}
      <aside
        className={`lg:block ${sidebarOpen ? "block" : "hidden"} lg:w-64 w-full bg-white rounded-xl shadow-sm p-4 space-y-4`}
      >
        <h2 className="text-base font-semibold mb-4">Settings</h2>

        <p className="text-[11px] text-gray-400 uppercase mb-2 px-2">Profile</p>
        <nav className="space-y-2 text-sm">
          <a
            href="#"
            className="flex items-center gap-2 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            General
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 bg-[#e8f1ff] text-blue-600 font-semibold rounded-lg"
          >
            <User className="w-4 h-4" />
            Edit Profile
          </a>
          <a
            href="#"
            className="flex items-center gap-2 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            <Lock className="w-4 h-4" />
            Change Password
          </a>
          <a
            href="#"
            className="flex items-center gap-2 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            <Bell className="w-4 h-4" />
            Notifications
          </a>
          <a
            href="#"
            className="flex items-center gap-2 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            <CreditCard className="w-4 h-4" />
            Subscription
          </a>
          <a
            href="#"
            className="flex items-center gap-2 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            <CreditCard className="w-4 h-4" />
            Payments
          </a>
        </nav>

        <div className="mt-10 px-3">
          <a
            href="#"
            className="flex items-center gap-2 text-red-500 text-sm font-medium hover:underline"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </a>
        </div>
      </aside>

      {/* RIGHT CONTENT */}
      <main className="flex-1 bg-white rounded-xl shadow-sm p-6 ml-6">
        {/* Edit Profile */}
        <section className="mb-10">
          <h3 className="text-base font-semibold mb-4">Edit Profile</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                value="Jane Smith"
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-400 mt-1">
                This will be displayed on your profile
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Profile Picture
              </label>
              <div className="flex items-center gap-4">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="User"
                  className="w-14 h-14 rounded-full object-cover border"
                />
                <label className="flex-1 cursor-pointer border-2 border-dashed border-gray-300 rounded-md p-4 text-center text-sm text-blue-600 hover:bg-blue-50 transition">
                  <ImagePlus className="mx-auto mb-1 w-4 h-4" />
                  Click to upload <br />
                  <span className="text-xs text-gray-400 block mt-1">
                    SVG, PNG, JPG, or GIF (max 800x400px)
                  </span>
                  <input type="file" className="hidden" />
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Change Password */}
        <section>
          <h3 className="text-base font-semibold mb-4">Change Password</h3>
          <p className="text-sm text-gray-500 mb-6">
            To change your password, fill in the fields below. Must include 8+
            characters, 1 uppercase, 1 lowercase, 1 number, and 1 symbol.
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Current Password
              </label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                New Password
              </label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-400 mt-1">
                Following our password guidelines ensures a strong and protected
                login experience.
              </p>
            </div>
          </div>

          <div className="flex justify-end mt-6">
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-md transition">
              Save Changes
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Settings;
