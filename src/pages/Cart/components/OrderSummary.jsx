import React, { useState } from "react";

const OrderSummary = ({
  vaultRef,
  totalPieces,
  subtotal,
  taxRate,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onCheckout,
  completedOrder,
}) => {
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoError, setPromoError] = useState("");
  const [applying, setApplying] = useState(false);

  const effectiveSubtotal =
    completedOrder && subtotal === 0
      ? Number(completedOrder.subtotal || 0)
      : subtotal;
  const effectivePieces =
    completedOrder && totalPieces === 0 && Array.isArray(completedOrder.items)
      ? completedOrder.items.reduce(
        (sum, item) => sum + (item.quantity ?? item.qty ?? 1),
        0
      )
      : totalPieces;

  const estimatedTax = effectiveSubtotal * taxRate;
  const discountAmount = appliedCoupon
    ? effectiveSubtotal * (appliedCoupon.discountPercent / 100)
    : 0;
  const shippingAmount = completedOrder
    ? Number(completedOrder.shippingPrice || 0)
    : 0;
  const totalAllocation = Math.max(
    0,
    effectiveSubtotal + estimatedTax + shippingAmount - discountAmount
  );

  const handlePromoSubmit = async (e) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    setApplying(true);
    setPromoError("");
    const result = await onApplyCoupon(promoCode);
    setApplying(false);
    if (result.valid) {
      setPromoCode("");
      setShowPromoInput(false);
    } else {
      setPromoError(result.message);
    }
  };

  return (
    <div className="space-y-5">
      {completedOrder && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 sm:p-5 text-emerald-900 shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-700">
              ✓ ORDER CONFIRMED // {completedOrder.vaultRef || vaultRef}
            </span>
            <span className="text-[11px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
              DISPATCH QUEUED
            </span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-700">
            Checkout completed for{" "}
            <span className="font-bold">
              {completedOrder.customer?.first_name?.value || ""}{" "}
              {completedOrder.customer?.last_name?.value || ""}
            </span>
            {completedOrder.customer?.email?.value
              ? ` (${completedOrder.customer.email.value})`
              : ""}
            .
          </p>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="h-2 w-full bg-[#2563eb]" />

        <div className="p-7 sm:p-8">
          <div className="flex items-center justify-between mb-7">
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 uppercase">
              ORDER SUMMARY
            </h2>
            <span className="text-xs font-mono text-slate-400">
              VAULT REF: {vaultRef}
            </span>
          </div>

          <div className="space-y-4 text-sm sm:text-base">
            <div className="flex items-center justify-between text-slate-600">
              <span>Subtotal ({effectivePieces} pieces)</span>
              <span className="font-bold text-slate-900">
                ${effectiveSubtotal.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span className="flex items-center gap-1.5">
                Estimated Shipping
                <span
                  className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-slate-300 text-[10px] text-slate-400"
                  title="Complimentary carbon-neutral shipping"
                >
                  ?
                </span>
              </span>
              {shippingAmount === 0 ? (
                <span className="font-bold text-[#16a34a] bg-emerald-50 px-2.5 py-1 rounded-md text-xs sm:text-sm">
                  FREE ($0.00)
                </span>
              ) : (
                <span className="font-bold text-slate-900">
                  ${shippingAmount.toFixed(2)}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span>Estimated Sales Tax ({Math.round(taxRate * 100)}%)</span>
              <span className="font-bold text-slate-900">
                ${estimatedTax.toFixed(2)}
              </span>
            </div>

            {appliedCoupon && (
              <div className="flex items-center justify-between bg-blue-50/80 border border-dashed border-blue-300 rounded-xl px-4 py-3 text-[#2563eb]">
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm">
                  <span>🏷️</span>
                  <span>{appliedCoupon.label}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-extrabold text-sm sm:text-base">
                    -${discountAmount.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={onRemoveCoupon}
                    className="text-blue-400 hover:text-red-500 text-sm cursor-pointer p-0.5"
                    title="Remove coupon"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}
          </div>

          <hr className="my-6 border-slate-100" />

          <div>
            <button
              type="button"
              onClick={() => setShowPromoInput((prev) => !prev)}
              className="w-full flex items-center justify-between text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              <span>HAVE AN ACCESS CODE / GIFT CARD?</span>
              <span className="text-slate-950 text-sm">
                {showPromoInput ? "▴" : "▾"}
              </span>
            </button>

            {showPromoInput && (
              <form onSubmit={handlePromoSubmit} className="mt-4 space-y-2.5">
                <div className="flex gap-2.5">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code (e.g. NOVA24)"
                    className="flex-1 text-sm text-slate-950 placeholder:text-slate-400 border border-slate-950 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#2563eb] uppercase"
                  />
                  <button
                    type="submit"
                    disabled={applying}
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold uppercase px-4 py-2.5 rounded-xl cursor-pointer disabled:opacity-50"
                  >
                    {applying ? "..." : "APPLY"}
                  </button>
                </div>
                {promoError && (
                  <p className="text-xs text-red-500">{promoError}</p>
                )}
              </form>
            )}
          </div>

          <hr className="my-6 border-slate-100" />

          <div className="flex items-end justify-between mb-7">
            <div>
              <p className="text-sm sm:text-base font-extrabold tracking-wide text-slate-900 uppercase">
                TOTAL ALLOCATION
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Includes duty and standard duties
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                ${totalAllocation.toFixed(2)}
              </p>
              <p className="text-xs font-semibold text-slate-400 uppercase mt-0.5">
                USD NET
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCheckout}
            disabled={totalPieces === 0}
            className="w-full bg-[#2563eb] hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold text-sm sm:text-base tracking-wider uppercase py-4 px-5 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span>🔒</span>
            <span>PROCEED TO CHECKOUT</span>
            <span>→</span>
          </button>

          <div className="grid grid-cols-3 gap-3 mt-7 pt-6 border-t border-slate-100 text-center">
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[#2563eb] text-base">🛡️</span>
              <span className="text-[11px] font-bold text-slate-500 leading-tight uppercase">
                256-BIT SSL
                <br />
                ENCRYPTED
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[#2563eb] text-base">↻</span>
              <span className="text-[11px] font-bold text-slate-500 leading-tight uppercase">
                30-DAY FREE
                <br />
                RETURNS
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[#2563eb] text-base">🏅</span>
              <span className="text-[11px] font-bold text-slate-500 leading-tight uppercase">
                100% AUTHENTIC
                <br />
                VERIFIED
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50/80 border border-blue-100 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
        <span className="text-[#2563eb] mt-0.5 text-base">⚡</span>
        <p>
          High volume capsule drop pieces are reserved for 15 minutes. Dispatch
          begins within 24h with carbon-neutral transit.
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;