import React from "react";

export default function Gallery() {
  const posts = [
    "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">My Posts</h3>
      <div className="grid grid-cols-3 gap-4">
        {posts.map((p, i) => (
          <img
            key={i}
            src={p}
            alt={`Post ${i + 1}`}
            className="rounded-xl object-cover w-full h-40 hover:scale-105 transition-transform duration-300"
          />
        ))}
      </div>
    </div>
  );
}
