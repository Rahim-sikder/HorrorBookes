import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export function CartPage() {
  const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();

  const generateOrderMessage = () => {
    const orderDetails = items.map(item => 
      `📚 ${item.name}\n   Author: ${item.author}\n   Quantity: ${item.quantity}\n   Price: ৳${item.price} x ${item.quantity} = ৳${item.price * item.quantity}`
    ).join('\n\n');
    
    const message = `🛒 *New Book Order*\n\n${orderDetails}\n\n💰 *Total: ৳${totalPrice}*\n\nPlease confirm my order. Thank you!`;
    return encodeURIComponent(message);
  };

  const handleWhatsAppCheckout = () => {
    const phoneNumber = "8801860178017"; // Your WhatsApp number
    const message = generateOrderMessage();
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleMessengerCheckout = () => {
    const pageId = "487849597749177"; // Your Facebook Page ID
    const message = generateOrderMessage();
    const messengerUrl = `https://m.me/${pageId}?text=${message}`;
    window.open(messengerUrl, '_blank');
  };

  if (totalItems === 0) {
    return (
      <div className="container mx-auto p-4">
        <div className="text-center py-12 bg-gradient-to-br from-gray-50 to-red-50 rounded-2xl border border-gray-200 shadow-lg">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
              <svg className="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-8 text-sm sm:text-base max-w-md mx-auto">
              Looks like you haven't added any books to your cart yet. Discover amazing books and start your reading journey!
            </p>
          </div>
          <div className="space-y-4">
            <Link 
              to="/" 
              className="group inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-sm sm:text-base font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd"/>
              </svg>
              Start Shopping
            </Link>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                </svg>
                Free Shipping
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
                </svg>
                Secure Payment
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Quality Books
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-xl border border-red-100">
        <div className="flex items-center gap-3">
          <div className="bg-red-600 text-white p-2 rounded-full">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
            </svg>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Your Cart</h2>
            <p className="text-sm text-gray-600">{totalItems} {totalItems === 1 ? 'item' : 'items'} selected</p>
          </div>
        </div>
        <button 
          onClick={clearCart}
          className="group flex items-center gap-2 text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-2 rounded-lg transition-all duration-200 text-sm sm:text-base self-start sm:self-auto border border-red-200 hover:border-red-300"
        >
          <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          Clear Cart
        </button>
      </div>

      <div className="grid gap-4 sm:gap-6">
        {items.map((item) => (
          <div key={item.id} className="group flex flex-col sm:flex-row gap-4 p-4 border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-red-300 transition-all duration-300 bg-white transform hover:-translate-y-1">
            {/* Mobile: Image and basic info in one row */}
            <div className="flex gap-4 sm:contents">
              <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="flex-grow min-w-0">
                <h3 className="font-semibold text-sm sm:text-base line-clamp-2 text-gray-800 group-hover:text-red-600 transition-colors duration-200">{item.name}</h3>
                <p className="text-gray-500 text-xs sm:text-sm truncate mt-1">{item.author}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-red-600 font-bold text-sm sm:text-base">৳{item.price}</span>
                  {item.originalPrice && (
                    <span className="line-through text-gray-400 text-xs sm:text-sm">৳{item.originalPrice}</span>
                  )}
                  <div className="flex items-center text-yellow-400 text-xs ml-auto">
                    ★★★★★
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile: Quantity and total in separate row */}
            <div className="flex items-center justify-between sm:contents">
              <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-2">
                <span className="text-xs sm:text-sm text-gray-600 sm:hidden font-medium">Qty:</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="bg-white border border-gray-300 hover:border-red-400 hover:bg-red-50 text-gray-700 hover:text-red-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  -
                </button>
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-sm sm:text-base min-w-[2.5rem] text-center font-semibold text-gray-800">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="bg-white border border-gray-300 hover:border-red-400 hover:bg-red-50 text-gray-700 hover:text-red-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="font-bold text-sm sm:text-lg text-gray-800 mb-1">৳{item.price * item.quantity}</p>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 text-xs sm:text-sm font-medium hover:underline transition-colors duration-200 flex items-center gap-1 ml-auto"
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-r from-gray-50 to-red-50 p-6 rounded-xl border border-gray-200 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Total Amount</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-bold text-gray-800">৳{totalPrice}</span>
              <span className="text-sm text-gray-500">({totalItems} items)</span>
            </div>
            <div className="flex items-center gap-2 text-green-600 text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
              Free shipping on orders over ৳500
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link 
            to="/" 
            className="group bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 px-4 sm:px-6 py-3 sm:py-4 rounded-lg border border-gray-300 hover:border-gray-400 text-center text-sm sm:text-base font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd"/>
            </svg>
            Continue Shopping
          </Link>
          
          <button 
            onClick={handleWhatsAppCheckout}
            className="group bg-green-600 hover:bg-green-700 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.694"/>
            </svg>
            <span className="hidden xs:inline">WhatsApp Order</span>
            <span className="xs:hidden">WhatsApp</span>
          </button>

          <button 
            onClick={handleMessengerCheckout}
            className="group bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0zm1.193 14.963l-3.056-3.259-5.963 3.259L10.732 8.1l3.13 3.259L19.752 8.1l-6.559 6.863z"/>
            </svg>
            <span className="hidden xs:inline">Messenger Order</span>
            <span className="xs:hidden">Messenger</span>
          </button>
        </div>
        
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
            </svg>
            Secure Payment
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
            </svg>
            30-Day Return Policy
          </div>
        </div>
      </div>
    </div>
  );
}