import React, { useState } from "react";
import ItemCard from "../Components/ItemCard";


const Home = () => {
  const items = [
    { title: "Books", description: "Organic Chemistry textbook", price: 150, location: "ABC College", semester: "Sem 1", category: "Books", categoryColor: "bg-gradient-to-br from-blue-500 to-blue-700" },
    { title: "Electronics", description: "Laptop", price: 26000, location: "ABC College", semester: "Sem 8", category: "Electronics", categoryColor: "bg-gradient-to-br from-orange-400 to-orange-600" },
    { title: "Electric", description: "Electric fan", price: 25000, location: "ABC College", semester: "Sem 4", category: "Electric", categoryColor: "bg-gradient-to-br from-green-400 to-green-600" },
    { title: "Furniture", description: "Study Table", price: 1500, location: "ABC College", semester: "Sem 5", category: "Furniture", categoryColor: "bg-gradient-to-br from-pink-400 to-pink-600" },
    { title: "Furniture", description: "Study Table", price: 1160, location: "ABC College", semester: "Sem 2", category: "Furniture", categoryColor: "bg-gradient-to-br from-red-400 to-red-600" },
    { title: "Study Table", description: "", price: 1500, location: "ABC College", semester: "Sem 3", category: "Furniture", categoryColor: "bg-gradient-to-br from-yellow-400 to-yellow-600" },
    { title: "Furniture", description: "Study Table", price: 1500, location: "ABC College", semester: "Sem 6", category: "Furniture", categoryColor: "bg-gradient-to-br from-indigo-400 to-indigo-600" },
  ];

  const services = [
    { title: "Notes Binding", price: "₹10 per notebook", color: "bg-yellow-400" },
    { title: "Need a Study Buddy?", price: "Tutor available", color: "bg-blue-400" },
    { title: "Book Delivery", price: "To your hostel", color: "bg-orange-400" },
  ];

  const categories = ["All Categories", "Books", "Electronics", "Electric", "Furniture"];
  const semesters = ["All", "Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6", "Sem 7", "Sem 8"];
  const sortOptions = ["Filter", "Newest", "Price Low → High", "Price High → Low"];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedSemester, setSelectedSemester] = useState("All");
  const [sortBy, setSortBy] = useState("Filter");

  const filteredItems = items
    .filter((item) => {
      const matchCategory =
        selectedCategory === "All Categories" || item.category === selectedCategory;
      const matchSemester =
        selectedSemester === "All" || item.semester === selectedSemester;
      const matchSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSemester && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === "Price Low → High") return a.price - b.price;
      if (sortBy === "Price High → Low") return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-300 to-blue-300 pt-4">
      
      {/* Header */}
      <div className="text-center pt-0">
        <h1 className="text-4xl font-bold text-gray-900">CampusMart</h1>
        <p className="text-gray-700 mt-2">Buy and sell items within your campus</p>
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
          {categories.map((cat, i) => (
            <option key={i}>{cat}</option>
          ))}
        </select>
        <select
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
          className="px-4 py-2 bg-white rounded-lg shadow"
        >
          {semesters.map((sem, i) => (
            <option key={i}>{sem}</option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 bg-white rounded-lg shadow"
        >
          {sortOptions.map((opt, i) => (
            <option key={i}>{opt}</option>
          ))}
        </select>
      </div>

      {/* Items Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 px-4">
        {filteredItems.map((item, i) => (
          <ItemCard key={i} {...item} />
        ))}
      </div>

      {/* Student Services Zone */}
      <div className="max-w-6xl mx-auto mt-10 bg-blue-900 text-white rounded-xl p-5">
        <h2 className="text-lg font-semibold mb-4">Student Services Zone</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg shadow text-center ${service.color} text-black`}
            >
              <h3 className="font-bold">{service.title}</h3>
              <p className="text-sm">{service.price}</p>
            </div>
          ))}
        </div>
      </div>

     
    </div>
  );
};

export default Home;
