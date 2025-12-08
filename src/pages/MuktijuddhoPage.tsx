import React from "react";

const books = [
  {
    image: require("../assets/img24.jpeg"),
    category: "মুক্তিযুদ্ধ বিষয়ক",
    name: "পথের দাবি (হার্ডকভার)",
    price: 335,
    authors: ["শরৎচন্দ্র চট্টোপাধ্যায়", "সেলিম আলফাজ (অনুবাদক)"]
  }
];

export default function MuktijuddhoPage() {
  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg overflow-hidden mt-10">
      {books.map((book, idx) => (
        <div key={idx} className="mb-8">
          <img src={book.image} alt={book.name} className="w-full h-64 object-cover" />
          <div className="p-6">
            <h2 className="text-xl font-bold mb-2">{book.name}</h2>
            <p className="text-gray-700 mb-1">Category: {book.category}</p>
            <p className="text-gray-700 mb-1">Price: <span className="font-semibold">৳{book.price}</span></p>
            <p className="text-gray-700 mb-1">Author(s): {book.authors.join(", ")}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
