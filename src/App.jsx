import "./App.css";
import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Layout from "./components/layout/Layout";

import HomePage from "./pages/Home/HomePage";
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


                <Route
                    path="/checkout"
                    element={<CheckOutPage setBagCart={setCart} CART={cart} />}
                />
=======
        <Route
          path="/checkout"
          element={<CheckOutPage setBagCart={setCart} />}
        />
7f349f3 (Update filters and collections)

                <Route
                    path="/product/:id"
                    element={
                        <ProductDetailsPage cart={cart} setCart={setCart} />
                    }
                />

                <Route
                    path="/cart"
                    element={<CartPage cart={cart} setCart={setCart} />}
                />

 HEAD
                <Route path="/collections" element={<AllCollectionsPage />} />
                <Route path="/new-arrivals" element={<AllCollectionsPage />} />
                <Route path="/men" element={<AllCollectionsPage />} />
                <Route path="/women" element={<AllCollectionsPage />} />
                <Route path="/shoes" element={<AllCollectionsPage />} />
                <Route path="/bags" element={<AllCollectionsPage />} />
                <Route path="/sale" element={<AllCollectionsPage />} />
=======
        <Route
          path="/collections"
          element={<AllCollectionsPage setCart={setCart} />}
        />

        <Route
          path="/new-arrivals"
          element={<AllCollectionsPage setCart={setCart} />}
        />
        <Route path="/men" element={<AllCollectionsPage setCart={setCart} />} />
        <Route
          path="/women"
          element={<AllCollectionsPage setCart={setCart} />}
        />
        <Route
          path="/shoes"
          element={<AllCollectionsPage setCart={setCart} />}
        />
        <Route
          path="/bags"
          element={<AllCollectionsPage setCart={setCart} />}
        />
        <Route
          path="/sale"
          element={<AllCollectionsPage setCart={setCart} />}
        />
7f349f3 (Update filters and collections)

                <Route
                    path="/order-confirmation"
                    element={<OrderConfirmationPage />}
                />
            </Route>
        </Routes>
    );
}
