import React, { useState, createContext } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, Outlet } from 'react-router-dom';

// Importing existing component modules
import Header from './components/MainSectionComponents/Header';
import Main from './components/Main';
import Footer from './components/MainSectionComponents/Footer';
import Signin from './components/Singnin';
import Signup from './components/Signup';
import Alert from './components/Alert';
import BusinessForm from './components/BusinessForm';
import ContactForm from './components/ContactForm';
import CreatorForm from './components/CreatorForm';
import BusinessDetails from './components/BusinessDetails';
import CreatorDetails from './components/CreatorDetails';
import About from './components/About';
import CompanyListings from './components/CompanyListings';
import ProductDetail3D from './components/ProductDetail3D';

// Import Shop component with dynamic product fetching
import Shop from './Shop';
import ProductDetail from './ProductDetail';

// Placeholder components for product management pages
const Homepage = () => <div className="p-8"><h1>Welcome to Our Store</h1></div>;
const Cart = () => <div className="p-8"><h1>Shopping Cart</h1></div>;
const Blog = () => <div className="p-8"><h1>Blog</h1></div>;
const Contact = () => <div className="p-8"><h1>Contact Us</h1></div>;

// Create Cart Context for global state management
export const CartContext = createContext();

// CartProvider component to manage cart state and operations
const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add product to cart or increment quantity if already exists
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: product.quantity || 1 }];
    });
  };

  // Remove product from cart by product ID
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Update quantity of a product in the cart
  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // Clear all items from the cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Layout component that wraps all pages with header and footer
const Layout = () => {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      {/* Header with navigation links */}
      <Header />

      {/* Main content area where routed pages are rendered */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

function App() {
  // State to manage the alert message and type
  const [alert, setAlert] = useState(null);

  // Function to show alert and auto-dismiss after 1.5 seconds
  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  return (
    <CartProvider>
      <Router>
        {/* Global alert display */}
        <Alert alert={alert} />

        {/* Route configuration for all pages */}
        <Routes>
          {/* Layout wrapper for pages with header and footer */}
          <Route element={<Layout />}>
            {/* Product management routes */}
            <Route path="/" element={<Homepage />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/about" element={<About showAlert={showAlert} />} />
            <Route path="/contact" element={<Contact />} />

            {/* Existing application routes */}
            <Route path="/CreatorshipsV2" element={<Main />} />
            <Route path="/signin" element={<Signin showAlert={showAlert} />} />
            <Route path="/signup" element={<Signup showAlert={showAlert} />} />
            <Route path="/submit-business" element={<BusinessForm showAlert={showAlert} />} />
            <Route path="/submit-creator" element={<CreatorForm showAlert={showAlert} />} />
            <Route path="/contact-form" element={<ContactForm showAlert={showAlert} />} />
            <Route path="/businesses" element={<BusinessDetails showAlert={showAlert} />} />
            <Route path="/creators" element={<CreatorDetails showAlert={showAlert} />} />
            <Route path="/other-businesses" element={<CompanyListings />} />
            <Route path="/product-3d/:id" element={<ProductDetail3D showAlert={showAlert} />} />
          </Route>

          {/* Redirect any unknown route to home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
  
