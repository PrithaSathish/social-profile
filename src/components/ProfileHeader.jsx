import React from "react";

export default function ProfileHeader() {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="relative">
        {/* Cover Image */}
        <img
          src="https://images.unsplash.com/photo-1503264116251-35a269479413"
          alt="Cover"
          className="w-full h-48 object-cover"
        />
        {/* Profile Avatar */}
        <div className="absolute -bottom-12 left-6">
          <img
            src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d"
            alt="User avatar"
            className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
          />
        </div>
      </div>

      {/* User Info */}
      <div className="pt-16 pb-6 px-6">
        <h2 className="text-2xl font-bold text-gray-800">S. Jayapritha</h2>
        <p className="text-gray-600">Web Developer | MERN Stack Enthusiast</p>

        <div className="flex space-x-6 mt-4 text-gray-700">
          <span>📍 Coimbatore, India</span>
          <span>💼 Entri Elevate - MERN Course</span>
        </div>
      </div>
    </div>
  );
}
