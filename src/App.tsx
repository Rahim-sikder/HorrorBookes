import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/Home";
import { ProductPage } from "./pages/Product";
import { CartPage } from "./pages/Cart";
import { CheckoutPage } from "./pages/Checkout";
import { CategoryPage } from "./pages/CategoryPage";
import { NovelPage } from "./pages/category/NovelPage";
import { EnglishPage } from "./pages/category/EnglishPage";
import { TranslatedNovelPage } from "./pages/category/TranslatedNovelPage";
import { IslamicPage } from "./pages/category/IslamicPage";
import { RomanticThrillerPage } from "./pages/category/RomanticThrillerPage";
import { HorrorThrillerPage } from "./pages/category/HorrorThrillerPage";
import { ThrillerPage } from "./pages/category/ThrillerPage";
import { ContemporaryPage } from "./pages/category/ContemporaryPage";
import { ClassicNovelPage } from "./pages/category/ClassicNovelPage";
import { MysteryDetectivePage } from "./pages/category/MysteryDetectivePage";
import { RomanticNovelPage } from "./pages/category/RomanticNovelPage";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { LoginPage } from "./pages/Login";
import { RegisterPage } from "./pages/Register";
import { ProtectedRoute } from "./Auth/ProtectedRoute";
import { AuthProvider } from "./Auth/AuthProvider"; // ✅ IMPORTANT
import { CartProvider } from "./context/CartContext";
import "./index.css";

function App() {
  return (
    <Router>
      <AuthProvider> {/* ✅ Wrap app in AuthProvider */}
        <CartProvider> {/* ✅ Wrap app in CartProvider */}
          <div className="flex flex-col min-h-screen bg-white text-gray-900 transition-colors duration-200">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/category/:category" element={<CategoryPage />} />
                <Route path="/category/novel" element={<NovelPage />} />
                <Route path="/category/english" element={<EnglishPage />} />
                <Route path="/category/translated-novel" element={<TranslatedNovelPage />} />
                <Route path="/category/islamic" element={<IslamicPage />} />
                <Route path="/category/romantic-thriller" element={<RomanticThrillerPage />} />
                <Route path="/category/horror-thriller" element={<HorrorThrillerPage />} />
                <Route path="/category/thriller" element={<ThrillerPage />} />
                  <Route path="/category/contemporary" element={<ContemporaryPage />} />
                  <Route path="/category/classic-novel" element={<ClassicNovelPage />} />
                  <Route path="/category/mystery-detective" element={<MysteryDetectivePage />} />
                  <Route path="/category/romantic-novel" element={<RomanticNovelPage />} />
                  <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={
                  <ProtectedRoute>
                    <CheckoutPage />
                  </ProtectedRoute>
                } />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
