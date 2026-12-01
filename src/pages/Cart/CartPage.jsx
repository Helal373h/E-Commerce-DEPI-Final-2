
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getCartData, validatePromoCode } from "../../services/cartService";
import { getProductById } from "../../data/products";

import CartItemCard from "./components/CartItemCard";
import OrderSummary from "./components/OrderSummary";
import PairsWellWith from "./components/PairsWellWith";

const recommendations = [8, 10, 4]
  .map(getProductById)
  .filter(Boolean);

const CartPage = ({ cart, setCart }) => {
  const navigate = useNavigate();

  // Use the shared cart coming from App.jsx
  const items = cart;

  const [vaultRef, setVaultRef] = useState("#URB-8492");
  const [taxRate, setTaxRate] = useState(0.08);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load additional cart information
  useEffect(() => {
    async function fetchCart() {
      const data = await getCartData();

      setVaultRef(data.vaultRef);
      setTaxRate(data.taxRate);
      setAppliedCoupon(data.defaultCoupon);

      setLoading(false);
    }

    fetchCart();
  }, []);

  // Update item quantity
  function handleUpdateQuantity(id, newQty) {
    if (newQty < 1) return;

    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: newQty }
          : item
      )
    );
  }

  // Remove item from cart
  function handleRemoveItem(id) {
    setCart((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }

  // Add a recommended product
  function handleQuickAdd(product) {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      const newItem = {
        id: product.id,
        collectionTag: product.collectionTag,
        title: product.title || product.name,
        size: product.size,
        color: product.color,
        materialBadge: null,
        imageBadge: product.badge,
        imageBadgeColor: product.badgeStyle,
        price: product.price,
        originalPrice: product.isSale ? product.oldPrice : null,
        quantity: 1,
        image: product.image,
      };

      return [...prev, newItem];
    });
  }

  // Apply coupon
  async function handleApplyCoupon(code) {
    const res = await validatePromoCode(code);

    if (res.valid) {
      setAppliedCoupon(res.coupon);
    }

    return res;
  }

  // Calculate cart information
  const totalPieces = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Navigate to checkout
  function handleCheckout() {
    navigate("/checkout", {
      state: {
        items,
        appliedCoupon,
        subtotal,
        taxRate,
        vaultRef,
      },
    });
  }

  return (
    <div className="min-h-screen bg-[#f8f9fb] flex flex-col">
      <main className="relative z-10 flex-grow max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-14 py-10 lg:py-14">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 uppercase">
              SHOPPING BAG
            </h1>

            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#2563eb] bg-blue-50 border border-blue-200 px-3 py-1 rounded-lg">
              [{totalPieces} {totalPieces === 1 ? "ITEM" : "ITEMS"}]
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-500 mt-2">
            Review drop selections prior to vault checkout reservation.
          </p>
        </div>

        {loading ? (
          <div className="py-24 text-center text-base font-medium text-slate-400">
            Loading vault bag...
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">

              {/* Cart Items */}
              <div className="lg:col-span-8">

                <div className="hidden sm:grid grid-cols-12 gap-4 items-center text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-400 px-6 border border-transparent mb-4">
                  <div className="col-span-6">
                    PIECE SPECIFICATION
                  </div>

                  <div className="col-span-3 text-center">
                    ALLOCATION
                  </div>

                  <div className="col-span-3 text-right">
                    SUBTOTAL
                  </div>
                </div>

                {items.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                    <p className="text-lg font-bold text-slate-700 mb-2">
                      Your shopping bag is currently empty.
                    </p>

                    <p className="text-sm text-slate-400 mb-6">
                      Add items from our modular recommendations below or browse the collection.
                    </p>

                    <Link
                      to="/"
                      className="inline-block bg-slate-900 text-white text-sm font-bold uppercase px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors"
                    >
                      EXPLORE DROPS
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {items.map((item) => (
                      <CartItemCard
                        key={`${item.id}-${item.size}-${item.color}`}
                        item={item}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemoveItem}
                      />
                    ))}
                  </div>
                )}

                {/* Continue Shopping */}
                <div className="mt-8">
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2.5 text-sm font-extrabold tracking-wider uppercase text-slate-700 hover:text-[#2563eb] transition-colors"
                  >
                    <span className="text-lg">←</span>
                    <span>CONTINUE SHOPPING</span>
                  </Link>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-4 lg:sticky lg:top-8">
                <OrderSummary
                  vaultRef={vaultRef}
                  totalPieces={totalPieces}
                  subtotal={subtotal}
                  taxRate={taxRate}
                  appliedCoupon={appliedCoupon}
                  onApplyCoupon={handleApplyCoupon}
                  onRemoveCoupon={() => setAppliedCoupon(null)}
                  onCheckout={handleCheckout}
                />
              </div>
            </div>

            {/* Recommendations */}
            <PairsWellWith
              products={recommendations}
              onQuickAdd={handleQuickAdd}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default CartPage;
