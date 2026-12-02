
import "./App.css";
import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Layout from "./components/layout/Layout";

import HomePage from "./pages/Home/HomePage";
import LoginPage from "./pages/Login/LoginPage";
import CartPage from "./pages/Cart/CartPage";
import ProductDetailsPage from "./pages/ProductDetails/ProductDetailsPage";
import AllCollectionsPage from "./pages/ShopCollection/AllCollectionsPage";
import OrderConfirmationPage from "./pages/orderconfirmation/Orderconfirmation";
import CheckOutPage from "./pages/Checkout/checkoutPage";

export default function App() {
    const loc = useLocation();

    function handleScroll() {
        window.scrollTo(0, 0);
    }

    useEffect(handleScroll, [loc.pathname]);

    
    const [cart, setCart] = useState([]);

    let cartCount = 0;

    for (let i = 0; i < cart.length; i++) {
        cartCount += cart[i].quantity;
    }

    return (
        <Routes>
            <Route element={<Layout cartCount={cartCount} />}>
                <Route path="/" element={<HomePage />} />

                <Route path="/login" element={<LoginPage />} />

                <Route path="/checkout" element={<CheckOutPage />} />

                <Route
                    path="/product/:id"
                    element={
                        <ProductDetailsPage
                            cart={cart}
                            setCart={setCart}
                        />
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <CartPage
                            cart={cart}
                            setCart={setCart}
                        />
                    }
                />

                <Route path="/collections" element={<AllCollectionsPage />} />
                <Route path="/new-arrivals" element={<AllCollectionsPage />} />
                <Route path="/men" element={<AllCollectionsPage />} />
                <Route path="/women" element={<AllCollectionsPage />} />
                <Route path="/sale" element={<AllCollectionsPage />} />

                <Route
                    path="/order-confirmation"
                    element={<OrderConfirmationPage />}
                />
            </Route>
        </Routes>
    );
}
