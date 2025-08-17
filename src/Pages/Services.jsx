import React, { useState } from "react";
// import Navbar from "../Components/Navbar";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const allServices = [
    { title: "Tutoring", description: "Help with coding assignments", price: "₹200/hr", location: "Library Area", semester: "Sem 3", category: "Tutoring", icon: "📚" },
    { title: "Notes Binding", description: "₹10 per notebook", price: "₹10", location: "Library", semester: "Sem 2", category: "Notes Binding", icon: "✂" },
    { title: "Event Setup Help", description: "Assist with event decorations", price: "Free", location: "Hall", semester: "Sem 5", category: "Event Help", icon: "🎭" },
    { title: "Sports Coaching", description: "Cricket coaching", price: "₹500/month", location: "Sports Complex", semester: "Sem 4", category: "Sports Coaching", icon: "🏏" },
  ];

  const categories = ["All Categories", "Tutoring", "Notes Binding", "Event Help", "Sports Coaching"];
  const semesters = ["All", "Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6", "Sem 7", "Sem 8"];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedSemester, setSelectedSemester] = useState("All");

  // Filter services
  const filteredServices = allServices.filter(
    (service) =>
      (selectedCategory === "All Categories" || service.category === selectedCategory) &&
      (selectedSemester === "All" || service.semester === selectedSemester) &&
      (service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 to-purple-400">
      {/* <Navbar /> */}

      {/* Header */}
      <div className="text-center mt-0">
        <h1 className="text-4xl font-bold text-gray-900">🛠 Student Services Zone</h1>
        <p className="text-gray-700 mt-2">Find or offer services within your campus</p>
      </div>

      {/* Search + Filters */}
      <div className="max-w-5xl mx-auto mt-6 px-4 flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          placeholder="Search for services..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 p-3 rounded-lg border shadow-sm"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 bg-white rounded-lg shadow"
        >
          {categories.map((cat, i) => <option key={i}>{cat}</option>)}
        </select>
        <select
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
          className="px-4 py-2 bg-white rounded-lg shadow"
        >
          {semesters.map((sem, i) => <option key={i}>{sem}</option>)}
        </select>
      </div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 px-4">
        {filteredServices.map((service, index) => (
          <div key={index} className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition relative">
            <div className="text-4xl mb-2">{service.icon}</div>
            <h3 className="font-bold text-lg">{service.title}</h3>
            <p className="text-sm text-gray-600">{service.description}</p>
            <p className="mt-2 font-bold text-blue-700">{service.price}</p>
            <p className="text-sm text-gray-500">Nearby: {service.location}</p>
            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Contact
            </button>
          </div>
        ))}
      </div>

      {/* Offer Service Button */}
      <div className="text-center my-1">
        <button
          onClick={() => navigate("/offer-service")}
          className="bg-blue-700 text-white px-6 py-6 rounded-lg shadow-lg hover:bg-blue-800 transition"
        >
          Offer a Service
        </button>
      </div>
    </div>
  );
};

export default Services;
