export function Footer() {
  return (
  <footer className="bg-gray-100 dark:bg-gray-800 mt-8 sm:mt-16 pt-6 sm:pt-10 border-t dark:border-gray-600 text-sm text-gray-700 dark:text-gray-300 transition-colors duration-200">
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-4 pb-6 sm:pb-10">
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <h3 className="font-bold border-b border-red-500 pb-2 mb-3 text-base">Connect with Us</h3>
            <div className="space-y-1">
              <p className="text-sm">NotunBazar,Sayednagor,B-block,Dhaka</p>
              <p className="text-sm"><b>Contact Number:</b> 01860178017</p>
              <p className="text-sm"><b>Email:</b> horrorbooks97@gmail.com</p>
            </div>
          </div>
          <div>
            <h3 className="font-bold border-b border-red-500 pb-2 mb-3 text-base">Explore More</h3>
            <ul className="space-y-1 text-sm">
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">Privacy & Policy</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">Terms & Conditions</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">Read Our Blogs</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold border-b border-red-500 pb-2 mb-3 text-base">My Account</h3>
            <ul className="space-y-1 text-sm">
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">Log In</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">Register</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">Wish List</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">All orders</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">Track order</li>
            </ul>
          </div>
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <h3 className="font-bold border-b border-red-500 pb-2 mb-3 text-base">Newsletter Signup</h3>
            <p className="text-sm mb-3">Get instant updates on new products and special promos!</p>
            <div className="flex border border-red-500 rounded overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email here..."
                className="w-full px-2 py-2 text-sm outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
              <button className="bg-red-600 text-white px-3 py-2 hover:bg-red-700 transition-colors text-sm">
                ➤
              </button>
            </div>
          </div>
        </div>
        <div className="bg-gray-600 dark:bg-gray-900 text-white text-center py-3 sm:py-4 text-xs sm:text-sm">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between px-4 space-y-2 sm:space-y-0">
            <p>&copy; 2025 <span className="font-bold">BDBOOKS.</span> All Rights Reserved</p>
            <p>
              Developed by <span className="text-lime-400 font-medium">Bintel Future Tech</span>
            </p>
          </div>
        </div>
      </footer>
  );
}