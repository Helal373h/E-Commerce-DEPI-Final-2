import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCartData, validatePromoCode } from "../../services/cartService";
import { getProductById } from "../../data/products";
import CartItemCard from "./components/CartItemCard";
import OrderSummary from "./components/OrderSummary";
import PairsWellWith from "./components/PairsWellWith";

const recommendations = [8, 10, 4].map(getProductById).filter(Boolean);
const CHECKOUT_STORAGE_KEY = "depi_checkout_state";

const CartPage = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const items = cart;
  const [vaultRef, setVaultRef] = useState("#URB-8492");
  const [taxRate, setTaxRate] = useState(0.08);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
      const data = await getCartData();
      setVaultRef(data.vaultRef);
      setTaxRate(data.taxRate);
      setAppliedCoupon(data.defaultCoupon);
      setLoading(false);
    };
    fetchCart();
  }, []);

  const handleUpdateQuantity = (id, newQty) => {
      if (newQty < 1) return;

      setCart((prev) =>
          prev.map((item) =>
              item.id === id ? { ...item, quantity: newQty } : item
          )
      );
  };

  const handleRemoveItem = (id) => {
      setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleQuickAdd = (product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          collectionTag: product.collectionTag,
          title: product.title,
          size: product.size,
          color: product.color,
          materialBadge: null,
          imageBadge: product.badge,
          imageBadgeColor: product.badgeStyle,
          price: product.price,
          originalPrice: product.isSale ? product.oldPrice : null,
          quantity: 1,
          image: product.image,
        },
      ];
    });
  };

  const handleApplyCoupon = async (code) => {
    const res = await validatePromoCode(code);
    if (res.valid) {
      setAppliedCoupon(res.coupon);
    }
    return res;
  };

  const totalPieces = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // حساب الخصم بنفس منطق OrderSummary تماماً لضمان تطابق السعر في Checkout
  const discountPercent = Number(
    appliedCoupon?.discountPercent ??
      appliedCoupon?.percentage ??
      appliedCoupon?.discount ??
      0
  );
  const fixedDiscount = Number(appliedCoupon?.amount ?? 0);
  const discountAmount = appliedCoupon
    ? discountPercent > 0
      ? subtotal * (discountPercent / 100)
      : fixedDiscount
    : 0;

  const estimatedTax = subtotal * taxRate;
  const totalAllocation = Math.max(0, subtotal + estimatedTax - discountAmount);

  const handleCheckout = () => {
    const checkoutPayload = {
      items,
      appliedCoupon,
      subtotal,
      discountAmount,
      taxRate,
      totalAllocation,
      vaultRef,
    };

    try {
      localStorage.setItem(
        CHECKOUT_STORAGE_KEY,
        JSON.stringify(checkoutPayload)
      );
    } catch (error) {
      console.error("Failed to save checkout state to localStorage:", error);
    }

    navigate("/checkout", {
      state: checkoutPayload,
    });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] flex flex-col">
      <main className="relative z-10 flex-grow max-w-[1600px] w-full mx-auto px-4 sm:px-8 lg:px-14 py-10 lg:py-14">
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
              <div className="lg:col-span-8">
                <div className="hidden sm:grid grid-cols-12 gap-4 items-center text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-400 px-6 border border-transparent mb-4">
                  <div className="col-span-6">PIECE SPECIFICATION</div>
                  <div className="col-span-3 text-center">ALLOCATION</div>
                  <div className="col-span-3 text-right">SUBTOTAL</div>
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
                        key={item.id}
                        item={item}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemoveItem}
                      />
                    ))}
                  </div>
                )}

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