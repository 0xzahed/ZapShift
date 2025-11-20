import React, { useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Coverage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const bangladeshCenter = [23.8103, 90.4125];

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            We are available in 64 districts
          </h1>

          <div className="flex justify-center items-center gap-2 max-w-md mx-auto">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search Here"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-400"
              />
            </div>
            <button className="bg-lime-400 hover:bg-lime-500 text-gray-800 font-semibold px-8 py-3 rounded-lg transition-colors">
              Search
            </button>
          </div>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            We deliver almost all over Bangladesh
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 max-w-4xl mx-auto">
          <MapContainer
            center={bangladeshCenter}
            zoom={7}
            scrollWheelZoom={false}
            style={{ height: "500px", width: "100%", borderRadius: "0.5rem" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default Coverage;
