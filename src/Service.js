import React from "react";

function Service() {
  return (
    <div className="min-h-screen bg-gray-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-700 mb-8 text-center">
          Our Services
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-yellow-700 mb-4">Web Development</h2>
            <p className="text-gray-300">
              Build modern, responsive websites tailored to your business needs.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-yellow-700 mb-4">Consulting</h2>
            <p className="text-gray-300">
              Expert advice on technology strategy and digital transformation.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-yellow-700 mb-4">Support</h2>
            <p className="text-gray-300">
              24/7 technical support to keep your systems running smoothly.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-yellow-700 mb-4">Maintenance</h2>
            <p className="text-gray-300">
              Regular updates and maintenance to ensure optimal performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
