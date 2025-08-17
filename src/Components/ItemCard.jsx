import React from "react";

const ItemCard = ({ title, price, location, categoryColor, description }) => {
  return (
    <div className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition bg-white">
      <div
        className={`h-32 w-full ${categoryColor}`}
      ></div>
      <div className="p-3">
        <h3 className="text-lg font-semibold">{title}</h3>
        {description && <p className="text-sm text-gray-500">{description}</p>}
        <p className="text-indigo-600 font-bold">{price}</p>
        <p className="text-sm text-gray-500">Nearby: {location}</p>
      </div>
    </div>
  );
};

export default ItemCard;
