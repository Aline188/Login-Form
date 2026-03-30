import React, { useState } from "react";

function Image() {
  const [images, setImages] = useState([]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImages((prev) => [...prev, event.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDeleteImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-800 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-700 mb-8 text-center">
          Image Gallery
        </h1>

        <div className="bg-gray-900 p-8 rounded-lg shadow-lg mb-8">
          <label className="block text-white mb-4 font-bold">Upload Images</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full p-3 border border-gray-600 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-700"
          />
        </div>

        {images.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div key={index} className="bg-gray-900 p-4 rounded-lg shadow-lg">
                <img
                  src={image}
                  alt={`Gallery ${index}`}
                  className="w-full h-64 object-cover rounded mb-4"
                />
                <button
                  onClick={() => handleDeleteImage(index)}
                  className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400">
            <p className="text-lg">No images uploaded yet. Upload some images to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Image;
