import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import book1 from "../assets/Slider1.webp";
import book2 from "../assets/Slider2.webp";
import book3 from "../assets/Slider3.webp";
import img4 from "../assets/img4.jpeg";
import img5 from "../assets/img5.jpeg";
import img6 from "../assets/img6.jpeg";
import img7 from "../assets/img7.jpeg";
import img9 from "../assets/img9.jpeg";
import img10 from "../assets/img10.jpeg";
import img11 from "../assets/img11.jpeg";
import img13 from "../assets/img13.jpeg";
import img14 from "../assets/img14.jpeg";
import img15 from "../assets/img15.jpeg";
import img16 from "../assets/img16.jpeg";
import img17 from "../assets/img17.jpeg";
import img18 from "../assets/img18.jpeg";
import img19 from "../assets/img19.jpeg";
import img20 from "../assets/img20.jpg";
import img21 from "../assets/img21.jpeg";
import imge23 from "../assets/imge23.jpeg";
import img24 from "../assets/img24.jpeg";
import { useCart } from "../context/CartContext";

export function HomePage() {
  const [index, setIndex] = useState(0);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search');
  const images = [book1, book2, book3];
  const { addToCart } = useCart();

  const demoBooks = [
    {
      id: 1,
      name: "IKIGAI",
      image: img10,
      author: "The Royal Scientific Publications",
      price: 200,
      originalPrice: 200,
      discount: 0,
      rating: 5,
      category: "English",
    },
    {
      id: 8,
      name: "KAIZEN",
      image: img9,
      author: "Japanese Philosophy",
      price: 250,
      originalPrice: 250,
      discount: 0,
      rating: 5,
      category: "English",
    },
    {
      id: 9,
      name: "The IKIGAI Journey",
      image: img4,
      author: "Life Philosophy",
      price: 200,
      originalPrice: 200,
      discount: 0,
      rating: 4,
      category: "English",
    },
    {
      id: 10,
      name: "ড্রাকুলা ভার্সেস শার্লক হোমস (পেপারব্যাক)",
      image: img5,
      author: "ব্র্যাম স্টোকার",
      price: 192,
      originalPrice: 192,
      discount: 0,
      rating: 4,
      category: "হরর থ্রিলার",
    },
    {
      id: 11,
      name: "মারিবার হলো তার সাধ (হার্ডকভার)",
      image: img6,
      author: "আনিসুল হক",
      price: 157,
      originalPrice: 157,
      discount: 0,
      rating: 4,
      category: "থ্রিলার",
    },
    {
      id: 12,
      name: "হৃদয়জ (হার্ডকভার)",
      image: img7,
      author: "তানিয়া শেখ",
      price: 252,
      originalPrice: 252,
      discount: 0,
      rating: 4,
      category: "সমকালীন",
    },
    {
      id: 2,
      name: "বই B",
      image: book2,
      author: "Writer B",
      price: 550,
      originalPrice: 550,
      discount: 0,
      rating: 4,
      category: "উপন্যাস",
    },
    {
      id: 3,
      name: "বই C",
      image: book3,
      author: "Writer C",
      price: 500,
      originalPrice: 500,
      discount: 0,
      rating: 4,
      category: "অনুবাদ উপন্যাস",
    },
    {
      id: 4,
      name: "বই D",
      image: book1,
      author: "Writer D",
      price: 450,
      originalPrice: 450,
      discount: 0,
      rating: 3,
      category: "ইসলামিক",
    },
    {
      id: 5,
      name: "বই E",
      image: book2,
      author: "Writer E",
      price: 650,
      originalPrice: 650,
      discount: 0,
      rating: 4,
      category: "রোমান্টিক থ্রিলার",
    },
    {
      id: 6,
      name: "বই F",
      image: book3,
      author: "Writer F",
      price: 800,
      originalPrice: 800,
      discount: 0,
      rating: 5,
      category: "হরর থ্রিলার",
    },
    {
      id: 7,
      name: "সমকালীন সাহিত্য",
      image: img11,
      author: "বিশিষ্ট লেখক",
      price: 600,
      originalPrice: 600,
      discount: 0,
      rating: 4,
      category: "সমকালীন",
    },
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
      id: 14,
      name: "শৈলচূড়ায় চাঁদের হাসি (হার্ডকভার)",
      image: img14,
      author: "ইলমা বেহরোজ",
      price: 480,
      originalPrice: 480,
      discount: 0,
      rating: 5,
      category: "সমকালীন",
    },
    {
      id: 15,
      name: "বহুব্রীহি (হার্ডকভার)",
      image: img15,
      author: "হুমায়ূন আহমেদ",
      price: 300,
      originalPrice: 300,
      discount: 0,
      rating: 5,
      category: "সমকালীন",
    },
    {
      id: 16,
      name: "অদৃশ্য সাম্রাজ্য (বিশ্বশাসনের নীলনকশা) (হার্ডকভার)",
      image: img16,
      author: "শামীম হোসাইন",
      price: 750,
      originalPrice: 750,
      discount: 0,
      rating: 5,
      category: "রহস্য ও গোয়েন্দা",
    },
    {
      id: 17,
      name: "প্রেমের পাঁচফোড়ন ৩ (হার্ডকভার)",
      image: img17,
      author: "আফনান লারা",
      price: 750,
      originalPrice: 750,
      discount: 0,
      rating: 5,
      category: "রোমান্টিক উপন্যাস",
    },
    {
      id: 18,
      name: "দ্য গার্ল হু লেপ্ট থ্রু টাইম (হার্ডকভার)",
      image: img18,
      author: "ইয়াশুতাকা শুতশুই, এ. এস. এম. রাহাত (অনুবাদক)",
      price: 120,
      originalPrice: 120,
      discount: 0,
      rating: 5,
      category: "অনুবাদ উপন্যাস",
    },
    {
      id: 19,
      name: "প্রিয়তমার ডাক্তার সাহেব (হার্ডকভার)",
      image: img19,
      author: "মারশিয়া জাহান মেঘ",
      price: 385,
      originalPrice: 385,
      discount: 0,
      rating: 5,
      category: "রোমান্টিক উপন্যাস",
    },
    {
      id: 20,
      name: "সাম্ভালা ট্রিলজি (হার্ডকভার)",
      image: img20,
      author: "শরীফুল হাসান",
      price: 1275,
      originalPrice: 1275,
      discount: 0,
      rating: 5,
      category: "থ্রিলার",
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
  ];

  const categoryList = [
    "উপন্যাস",
    "English",
    "অনুবাদ উপন্যাস",
    "ইসলামিক",
    "রোমান্টিক থ্রিলার",
    "হরর থ্রিলার",
    "থ্রিলার",
    "সমকালীন",
    "চিরায়ত উপন্যাস",
    "রহস্য ও গোয়েন্দা",
    "রোমান্টিক উপন্যাস"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  // Filter books based on search query
  const filteredBooks = searchQuery 
    ? demoBooks.filter(book => 
        book.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : demoBooks;

  // Filter categories to show based on search
  const filteredCategories = searchQuery
    ? categoryList.filter(category => 
        filteredBooks.some(book => book.category === category)
      )
    : categoryList;

  return (
    <section className="container mx-auto px-2 sm:px-4 py-4 space-y-4 sm:space-y-8">
      {/* Auto Slider - hide when searching */}
      {!searchQuery && (
        <div className="w-full overflow-hidden rounded-lg shadow-md">
          <img
            src={images[index]}
            alt={`Slide ${index + 1}`}
            className="w-full h-[180px] sm:h-[250px] md:h-[350px] lg:h-[400px] object-cover transition-all duration-500"
          />
        </div>
      )}

      {/* Search Results Header */}
      {searchQuery && (
        <div className="mb-4 sm:mb-6 text-center px-2">
          <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
            Search Results for "{searchQuery}"
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Found {filteredBooks.length} book(s)
          </p>
        </div>
      )}

      {/* Category Sections */}
      {searchQuery ? (
        // Show search results
        filteredBooks.length > 0 ? (
          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-4 lg:gap-6">
              {filteredBooks.map((book) => (
                <div key={book.id} className="group relative border border-gray-200 rounded-xl shadow-sm hover:shadow-2xl p-2 sm:p-4 bg-white transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer overflow-hidden">
                  {/* Discount Badge */}
                  {book.discount > 0 && (
                    <div className="absolute top-1 right-1 sm:top-2 sm:right-2 bg-gradient-to-r from-red-600 to-red-700 text-white text-xs font-bold px-1 py-0.5 sm:px-2 sm:py-1 rounded-full z-10 animate-pulse">
                      {book.discount}% OFF
                    </div>
                  )}
                  
                  {/* Wishlist Button */}
                  <div className="absolute top-1 left-1 sm:top-2 sm:left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <button className="bg-white/80 backdrop-blur-sm text-red-600 hover:text-red-700 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                      </svg>
                    </button>
                  </div>

                  {/* Image Container with Overlay */}
                  <div className="relative overflow-hidden rounded-lg mb-2 bg-gradient-to-br from-gray-50 to-gray-100">
                    <img 
                      src={book.image} 
                      alt={book.name} 
                      className="w-full h-24 sm:h-32 md:h-40 object-contain mx-auto transition-transform duration-500 group-hover:scale-110" 
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-2">
                      <div className="flex gap-1 sm:gap-2">
                        <button className="bg-white/90 backdrop-blur-sm text-gray-700 hover:text-blue-600 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                          </svg>
                        </button>
                        <button className="bg-white/90 backdrop-blur-sm text-gray-700 hover:text-green-600 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zM8 6V5a2 2 0 114 0v1H8zm2 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Book Details */}
                  <div className="space-y-1">
                    <h3 className="text-xs sm:text-sm font-semibold leading-tight text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors duration-200">{book.name}</h3>
                    <p className="text-xs text-gray-500 truncate">{book.author}</p>
                    <p className="text-xs text-blue-600 truncate">Category: {book.category}</p>
                    
                    {/* Rating */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-yellow-500 text-xs sm:text-sm">
                        {"★".repeat(book.rating)}{"☆".repeat(5 - book.rating)}
                      </div>
                      <span className="text-xs text-gray-400">{book.rating}/5</span>
                    </div>
                    
                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <div>
                        {book.discount > 0 && (
                          <span className="line-through text-gray-400 text-xs mr-1 sm:mr-2">৳{book.originalPrice}</span>
                        )}
                        <span className="text-red-600 font-bold text-sm sm:text-lg">৳{book.price}</span>
                      </div>
                      {book.discount > 0 && (
                        <span className="bg-green-100 text-green-800 text-xs px-1 py-0.5 rounded font-medium">
                          Save ৳{book.originalPrice - book.price}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button 
                    onClick={() => addToCart(book)}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-2 rounded-lg text-sm font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg mt-2 group-hover:animate-pulse"
                  >
                    <span className="flex items-center justify-center gap-1">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
                      </svg>
                      ADD TO CART
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No books found for "{searchQuery}"</p>
          </div>
        )
      ) : (
        // Show all categories when not searching
        filteredCategories.map((category, i) => (
          <div key={i}>
            <h2 className="text-xl font-bold text-gray-800 mb-4">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {demoBooks
                .filter(book => book.category === category)
                .map((book) => (
                  <div key={book.id + category} className="group relative border border-gray-200 rounded-xl shadow-sm hover:shadow-2xl p-4 bg-white transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer overflow-hidden">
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
          </div>
        ))
      )}
    </section>
  );
}
