import React, { useState } from "react";
// import Navbar from "../Components/Navbar";

const OfferService = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("Tutoring");
  const [semester, setSemester] = useState("Sem 1");

  const categories = ["Tutoring", "Notes Binding", "Event Help", "Sports Coaching"];
  const semesters = ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6", "Sem 7", "Sem 8"];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newService = { title, description, price, location, category, semester };
    console.log("🛠 Service Posted:", newService);
    alert("✅ Your service has been posted!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 to-purple-400">
      {/* <Navbar /> */}
      <div className="max-w-3xl mx-auto mt-0 bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4">Offer a Service</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Service Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border rounded p-3"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full border rounded p-3"
          />
          <input
            type="text"
            placeholder="Price (e.g. ₹200/hr or Free)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-full border rounded p-3"
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            className="w-full border rounded p-3"
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border rounded p-3">
            {categories.map((cat, idx) => <option key={idx}>{cat}</option>)}
          </select>
          <select value={semester} onChange={(e) => setSemester(e.target.value)} className="w-full border rounded p-3">
            {semesters.map((sem, idx) => <option key={idx}>{sem}</option>)}
          </select>
          <button type="submit" className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition">
            Post Service
          </button>
        </form>
      </div>
    </div>
  );
};

export default OfferService;
