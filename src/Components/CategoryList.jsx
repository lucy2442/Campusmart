import React from "react";

const categories = [
  { name: "Books", icon: "📚" },
  { name: "Electronics", icon: "💻" },
  { name: "Hostel", icon: "🛏" },
  { name: "Sports", icon: "🏏" },
  { name: "Free Zone", icon: "🎁" },
  { name: "Services", icon: "🛠" },
];

const CategoryList = () => {
  return (
    <div className="flex overflow-x-auto space-x-4 py-4">
      {categories.map((cat, index) => (
        <button key={index} className="flex flex-col items-center p-3 bg-white shadow rounded-lg hover:shadow-lg min-w-[80px]">
          <span className="text-2xl">{cat.icon}</span>
          <span className="text-sm font-medium">{cat.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryList;
