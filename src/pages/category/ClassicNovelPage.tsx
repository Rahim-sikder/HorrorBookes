import { useCart } from "../../context/CartContext";
import img13 from "../../assets/img13.jpeg";
import img21 from "../../assets/img21.jpeg";
import imge23 from "../../assets/imge23.jpeg";
import img24 from "../../assets/img24.jpeg";

export function ClassicNovelPage() {
  const { addToCart } = useCart();

  const classicNovelBooks = [
    {
      id: 13,
      name: "ঘরে-বাইরে (হার্ডকভার)",
      image: img13,
      author: "রবীন্দ্রনাথ ঠাকুর",
      price: 182,
      originalPrice: 182,
      discount: 0,
      rating: 5,
      category: "চিরায়ত উপন্যাস",
    },
    {
      id: 21,
      name: "পথের পাঁচালী (হার্ডকভার)",
      image: img21,
      author: "বিভূতিভূষণ বন্দ্যোপাধ্যায়",
      price: 215,
      originalPrice: 215,
      discount: 0,
      rating: 5,
      category: "চিরায়ত উপন্যাস",
    },
    {
      id: 23,
      name: "শেষের কবিতা (হার্ডকভার)",
      image: imge23,
      author: "রবীন্দ্রনাথ ঠাকুর",
      price: 165,
      originalPrice: 165,
      discount: 0,
      rating: 5,
      category: "চিরায়ত উপন্যাস",
    },
    {
      id: 24,
      name: "পথের দাবি (হার্ডকভার)",
      image: img24,
      author: "শরৎচন্দ্র চট্টোপাধ্যায়, সেলিম আলফাজ (অনুবাদক)",
      price: 335,
      originalPrice: 335,
      discount: 0,
      rating: 5,
      category: "চিরায়ত উপন্যাস",
    },
    // Add more চিরায়ত উপন্যাস books here
  ];

  return (
    <section className="container mx-auto p-4 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">চিরায়ত উপন্যাস</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {classicNovelBooks.map((book) => (
          <div key={book.id} className="group relative border border-gray-200 rounded-xl shadow-sm hover:shadow-2xl p-4 bg-white transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer overflow-hidden">
            {/* Discount Badge */}
            {book.discount > 0 && (
              <div className="absolute top-2 right-2 bg-gradient-to-r from-red-600 to-red-700 text-white text-xs font-bold px-2 py-1 rounded-full z-10 animate-pulse">
                {book.discount}% OFF
              </div>
            )}
            
            {/* Wishlist Button */}
            <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <button className="bg-white/80 backdrop-blur-sm text-red-600 hover:text-red-700 w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                </svg>
              </button>
            </div>

            {/* Image Container with Overlay */}
            <div className="relative overflow-hidden rounded-lg mb-3 bg-gradient-to-br from-gray-50 to-gray-100">
              <img 
                src={book.image} 
                alt={book.name} 
                className="w-full h-40 object-contain mx-auto transition-transform duration-500 group-hover:scale-110" 
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-2">
                <div className="flex gap-2">
                  <button className="bg-white/90 backdrop-blur-sm text-gray-700 hover:text-blue-600 w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                    </svg>
                  </button>
                  <button className="bg-white/90 backdrop-blur-sm text-gray-700 hover:text-green-600 w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zM8 6V5a2 2 0 114 0v1H8zm2 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Book Details */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold leading-snug text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors duration-200">{book.name}</h3>
              <p className="text-xs text-gray-500 truncate">{book.author}</p>
              
              {/* Rating */}
              <div className="flex items-center justify-between">
                <div className="flex items-center text-yellow-500 text-sm">
                  {"★".repeat(book.rating)}{"☆".repeat(5 - book.rating)}
                </div>
                <span className="text-xs text-gray-400">{book.rating}/5</span>
              </div>
              
              {/* Price */}
              <div className="flex items-center justify-between">
                <div>
                  {book.discount > 0 && (
                    <span className="line-through text-gray-400 text-sm mr-2">৳{book.originalPrice}</span>
                  )}
                  <span className="text-red-600 font-bold text-lg">৳{book.price}</span>
                </div>
                {book.discount > 0 && (
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-medium">
                    Save ৳{book.originalPrice - book.price}
                  </span>
                )}
              </div>
            </div>

            {/* Add to Cart Button */}
            <button 
              onClick={() => addToCart(book)}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg mt-3 group-hover:animate-pulse"
            >
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
                </svg>
                ADD TO CART
              </span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}