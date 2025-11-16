import React from "react";

function Categories() {
  const categories = [
    { name: "Pizza", icon: "🍕" },
    { name: "Burgers", icon: "🍔" },
    { name: "Sushi", icon: "🍣" },
    { name: "Pasta", icon: "🍝" },
    { name: "Salads", icon: "🥗" },
    { name: "Desserts", icon: "🍰" },
  ];
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Browse by Category
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <button
              key={index}
              className="bg-gray-50 hover:bg-orange-50 cursor-pointer border-2 border-transparent hover:border-orange-500 rounded-2xl p-6 flex flex-col items-center space-y-2 transition"
            >
              <span className="text-4xl">{category.icon}</span>
              <span className="text-sm font-medium text-gray-900">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
