import React, { useState } from "react";

const PostFreeItem = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Books");
  const [semester, setSemester] = useState("Sem 1");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);

  const categories = ["Books", "Hostel", "Club", "Furniture"];
  const semesters = ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6", "Sem 7", "Sem 8"];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      title,
      description,
      category,
      semester,
      location,
      price: 0, 
      image,
    };
    console.log("📦 Free Item Posted:", newItem);
    alert("✅ Your free item has been posted!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 to-green-400 pt-20">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4 justify-center">🎁 Post a Free Item</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Item Title"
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
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border rounded p-3">
            {categories.map((cat, idx) => (
              <option key={idx}>{cat}</option>
            ))}
          </select>
          <select value={semester} onChange={(e) => setSemester(e.target.value)} className="w-full border rounded p-3">
            {semesters.map((sem, idx) => (
              <option key={idx}>{sem}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            className="w-full border rounded p-3"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full"
          />
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
          >
            Post Free Item
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostFreeItem;
