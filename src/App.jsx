import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./dashboard/Home"; // make sure the path is correct
import Discover from "./dashboard/Discover";
import Course from "./dashboard/Course";
import Feeddash from "./dashboard/Feeddash";
import Settingdash from "./dashboard/Settingdas";
import Home2 from "./dashboard/Home"
import ResetPassword from "./components/ResetPassword";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home2 />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route path="/discover" element={<Discover />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/feedback" element={<Feeddash />} />
        <Route path="/settings" element={<Settingdash />} />
        <Route path="/resetpassword/:resetToken" element={<ResetPassword />} />




      </Routes>

    </Router>
  );
}

export default App;
