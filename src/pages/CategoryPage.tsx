import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import book1 from "../assets/Slider1.webp";
import book2 from "../assets/Slider2.webp";
import book3 from "../assets/Slider3.webp";
import img11 from "../assets/img11.jpeg";

export function CategoryPage() {
  const { category } = useParams();
  const { addToCart } = useCart();

  const demoBooks = [
    {
      id: 1,
      name: "রয়েল ভার্সিটি - ক মডেল টেস্ট",
      image: book1,
      author: "The Royal Scientific Publications",
      price: 700,
      originalPrice: 700,
      discount: 0,
      rating: 5,
      category: "English",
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
      id: 8,
      name: "থ্রিলার বই",
      image: book1,
      author: "থ্রিলার লেখক",
      price: 400,
      originalPrice: 400,
      discount: 0,
      rating: 4,
      category: "থ্রিলার",
    },
  ];

  const categoryBooks = demoBooks.filter(book => book.category === category);

  return (
    <section className="container mx-auto p-4 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">{category}</h1>
      
      {categoryBooks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">এই ক্যাটাগরিতে এখনো কোনো বই নেই।</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categoryBooks.map((book) => (
            <div key={book.id} className="relative border rounded shadow hover:shadow-lg p-4 bg-white">
              {book.discount > 0 && (
                <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                  {book.discount}% OFF
                </div>
              )}
              <img src={book.image} alt={book.name} className="w-full h-40 object-contain mx-auto" />
              <h3 className="text-sm font-semibold mt-2 leading-snug">{book.name}</h3>
              <p className="text-xs text-gray-500 mb-1">{book.author}</p>
              <div className="flex items-center text-yellow-500 text-sm mb-2">
                {"★".repeat(book.rating)}{"☆".repeat(5 - book.rating)}
              </div>
              <div className="mb-2">
                {book.discount > 0 && (
                  <span className="line-through text-gray-400 text-sm mr-2">৳{book.originalPrice}</span>
                )}
                <span className="text-red-600 font-semibold text-lg">৳{book.price}</span>
              </div>
              <button 
                onClick={() => addToCart(book)}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded text-sm font-semibold"
              >
                ADD TO CART
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}