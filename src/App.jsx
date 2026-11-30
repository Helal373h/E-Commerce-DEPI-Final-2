import "./App.css";
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/Home/HomePage";
import LoginPage from "./pages/Login/LoginPage";
import CartPage from "./pages/Cart/CartPage";
import ProductDetailsPage from "./pages/ProductDetails/ProductDetailsPage";
import AllCollectionsPage from "./pages/ShopCollection/AllCollectionsPage";
import OrderConfirmationPage from "./pages/orderconfirmation/Orderconfirmation";
<<<<<<< HEAD
import CheckoutPage from "./pages/Checkout/checkoutPage";

export default function App() {
  function handlescroll() {
    window.scrollTo(0, 0);
  }

  const loc = useLocation();
  useEffect(handlescroll, [loc.pathname]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cart" element={<CartPage />} />

        <Route path="/checkout" element={<CheckoutPage />} />

        <Route path="/product" element={<ProductDetailsPage />} />
        <Route path="/collections" element={<AllCollectionsPage />} />
        <Route path="/new-arrivals" element={<AllCollectionsPage />} />
        <Route path="/men" element={<AllCollectionsPage />} />
        <Route path="/women" element={<AllCollectionsPage />} />
        <Route path="/sale" element={<AllCollectionsPage />} />
        <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
      </Route>
    </Routes>
  );
}
=======
import CheckOutPage from "./pages/Checkout/checkoutPage";

export default function App() {
    function handlescroll() {
        window.scrollTo(0, 0);
    }

    const loc = useLocation();
    useEffect(handlescroll, [loc.pathname]);

    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/product" element={<ProductDetailsPage />} />
                <Route path="/collections" element={<AllCollectionsPage />} />
                <Route
                    path="/order-confirmation"
                    element={<OrderConfirmationPage />}
                />
                <Route path="/checkout" element={<CheckOutPage />} />
            </Route>
        </Routes>
    );
}
>>>>>>> 55c8dbc2648a6f85c5dec491fa1e05e1acaca985
