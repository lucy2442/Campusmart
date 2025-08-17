import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Services from "./Pages/Services";
import PostItem from "./Pages/PostItem";
import FreeZone from "./Pages/FreeZone";
import OfferServices from "./Pages/OfferService";
import PostFreeItem from "./Pages/PostFreeItem";
import Chat from "./Pages/Chat";
import Profile from "./Pages/Profile";
import Logout from "./Pages/Logout";

function App() {
  return (
    <Router>
      {/* ✅ Global Navbar */}
      <Navbar />

      {/* ✅ Page Content */}
      <div className="flex flex-col min-h-screen">
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/post-item" element={<PostItem />} />
            <Route path="/free-zone" element={<FreeZone />} />
            <Route path="/offer-service" element={<OfferServices />} />
            <Route path="/post-free-item" element={<PostFreeItem />} />
            <Route path = "/chat" element = {<Chat/>}/>
            <Route path="/profile" element={<Profile />} />
            <Route path="/logout" element={<Logout />} />

          </Routes>
        </div>

        {/* ✅ Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
