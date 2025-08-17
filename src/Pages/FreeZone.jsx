import React, { useState } from "react";
// import Navbar from "../Components/Navbar";
import ItemCard from "../Components/ItemCard";
import { useNavigate } from "react-router-dom";


const FreeZone = () => {
  const navigate = useNavigate(); // ✅ Moved inside component

  const allItems = [
    { title: "Books", description: "DSM textbook", price: 0, location: "ABC College", semester: "Sem 1", category: "Books", color: "bg-gradient-to-br from-blue-500 to-blue-700" },
    { title: "Hostel", description: "Pillow", price: 0, location: "ABC College", semester: "Sem 2", category: "Hostel", color: "bg-gradient-to-br from-pink-400 to-pink-600" },
    { title: "Club Props", description: "Clown vice", price: 0, location: "ABC College", semester: "Sem 3", category: "Club", color: "bg-gradient-to-br from-teal-400 to-teal-600" },
    { title: "Textbooks", description: "Engineering books", price: 0, location: "ABC College", semester: "Sem 4", category: "Books", color: "bg-gradient-to-br from-orange-400 to-orange-600" },
  ];

  const categories = ["All Categories", "Books", "Hostel", "Club"];
  const semesters = ["All", "Sem 1", "Sem 2", "Sem 3", "Sem 4"];
  const sortOptions = ["Newest", "A-Z", "Z-A"];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedSemester, setSelectedSemester] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  // Filter & Sort
  const filteredItems = allItems
    .filter(item =>
      item.price === 0 &&
      (selectedCategory === "All Categories" || item.category === selectedCategory) &&
      (selectedSemester === "All" || item.semester === selectedSemester) &&
      (item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === "A-Z") return a.title.localeCompare(b.title);
      if (sortBy === "Z-A") return b.title.localeCompare(a.title);
      return 0; // newest by default
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 to-green-400">
      {/* <Navbar /> */}

      {/* Header */}
      <div className="text-center mt-0">
        <h1 className="text-4xl font-bold text-gray-900">🎁 Free Zone</h1>
        <p className="text-gray-700 mt-2">Items available for free from your campus</p>
      </div>

      {/* Search + Filters */}
      <div className="max-w-5xl mx-auto mt-6 px-4 flex flex-col sm:flex-row items-center gap-3">
        <input
          type="text"
          placeholder="Search for items..."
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
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 bg-white rounded-lg shadow"
        >
          {sortOptions.map((opt, i) => <option key={i}>{opt}</option>)}
        </select>
      </div>

      {/* Items Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 px-4">
        {filteredItems.map((item, i) => (
          <div key={i} className="relative">
            <ItemCard {...item} />
            <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">FREE</span>
          </div>
        ))}
      </div>

      {/* Post Free Item Button */}
      <div className="text-center my-1">
        <button
          onClick={() => navigate("/post-free-item")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition"
        >
          Post a Free Item
        </button>
      </div>
    </div>
  );
};

export default FreeZone;
