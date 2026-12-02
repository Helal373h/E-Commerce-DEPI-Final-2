import { useLocation } from "react-router-dom";
import placeholderImg from "/src/assets/placeholder0.png";

const CHECKOUT_STORAGE_KEY = "depi_checkout_state";

function formatPrice(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

function ManifestItem({ item }) {
  const subtitle =
    [item.color, item.materialBadge].filter(Boolean).join(" // ") ||
    item.collectionTag ||
    "URBANOVA COLLECTION";

  return (
    <article className="grid grid-cols-[54px_minmax(0,1fr)_auto] items-center gap-3 border-b border-slate-100 py-2.5 last:border-b-0">
      <div className="relative">
        <img
          src={item.image || placeholderImg}
          alt={item.title}
          className="h-[64px] w-[54px] rounded-xl border border-slate-200 object-cover"
        />

        <span className="absolute left-1 top-1 rounded bg-slate-900 px-1.5 py-0.5 text-[7px] font-bold text-white">
          {item.size || "N/A"}
        </span>

        <span className="absolute bottom-1 right-1 rounded bg-blue-600 px-1 py-0.5 text-[7px] font-bold text-white">
          QTY {item.quantity}
        </span>
      </div>

      <div className="min-w-0">
        <h3 className="text-[9px] font-extrabold leading-tight text-slate-800">
          {item.title}
        </h3>

        <p className="mt-1 text-[8px] leading-tight text-slate-500">
          {subtitle}
        </p>

        <span className="mt-1 inline-block rounded bg-blue-50 px-1.5 py-0.5 text-[7px] font-bold text-blue-600">
          {item.imageBadge || item.collectionTag || "URBANOVA"}
        </span>
      </div>

      <p className="self-start pt-2 text-[9px] font-extrabold tabular-nums text-slate-800">
        {formatPrice(item.price * item.quantity)}
      </p>
    </article>
  );
}

export default function ManifestOrderSummary({ shipping, onCompleteOrder }) {
  const { state } = useLocation();

  let savedState = null;
  if (!state?.items) {
    try {
      const raw = localStorage.getItem(CHECKOUT_STORAGE_KEY);
      savedState = raw ? JSON.parse(raw) : null;
    } catch {
      savedState = null;
    }
  }

  const checkoutData = state?.items ? state : savedState;

  const items = checkoutData?.items ?? [];
  const appliedCoupon = checkoutData?.appliedCoupon ?? null;
  const taxRate = Number(checkoutData?.taxRate ?? 0.08);
  const vaultRef = checkoutData?.vaultRef ?? "#URB-8492";

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  // قراءة قيمة الخصم الممررة مباشرة أو حسابها من الكوبون أياً كان اسم الحقل
  const couponPercent = Number(
    appliedCoupon?.discountPercent ??
      appliedCoupon?.percentage ??
      appliedCoupon?.discount ??
      0
  );
  const couponFixed = Number(appliedCoupon?.amount ?? 0);

  const computedDiscount = appliedCoupon
    ? couponPercent > 0
      ? subtotal * (couponPercent / 100)
      : couponFixed
    : 0;

  const passedDiscount = Number(checkoutData?.discountAmount ?? 0);
  const discountAmount =
    passedDiscount > 0 ? passedDiscount : computedDiscount;

  const hasDiscount = discountAmount > 0 || Boolean(appliedCoupon);
  const couponLabel =
    appliedCoupon?.code || appliedCoupon?.label || "VAULT PASS";

  const estimatedTax = subtotal * taxRate;
  const shippingPrice = Number(shipping?.price || 0);

  const total = Math.max(
    0,
    subtotal + estimatedTax - discountAmount + shippingPrice
  );

  return (
    <aside
      className="min-w-0 space-y-4"
      aria-label="Manifest and order summary"
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <header className="mb-1 flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-[13px] font-extrabold tracking-wide text-slate-900">
            <span className="mr-2 text-blue-600">▤</span>
            MANIFEST // {items.length} ITEMS
          </h2>

          <span className="text-[8px] font-bold text-slate-400">
            {vaultRef}
          </span>
        </header>

        <div>
          {items.length > 0 ? (
            items.map((item) => <ManifestItem key={item.id} item={item} />)
          ) : (
            <p className="py-6 text-center text-xs text-slate-400">
              No products found. Please return to your cart.
            </p>
          )}
        </div>

        <div className="mt-3">
          <h3 className="mb-2 text-[9px] font-extrabold tracking-wide text-slate-500">
            VAULT PASS / PROMOTIONAL CODES
          </h3>

          <div className="flex gap-2">
            <input
              readOnly
              value={hasDiscount ? couponLabel : "NO COUPON"}
              aria-label="Promotional code"
              className="h-9 min-w-0 flex-1 rounded-xl border border-slate-200 bg-[#f8fafc] px-3 text-[10px] text-slate-700"
            />
          </div>

          {hasDiscount && (
            <div className="mt-2">
              <span className="rounded-full border border-blue-100 bg-blue-50 px-2 py-1 text-[8px] font-bold text-blue-600">
                ✓ APPLIED: {couponLabel} (-{formatPrice(discountAmount)})
              </span>
            </div>
          )}
        </div>

        <div className="mt-3 space-y-2 border-y border-slate-100 py-3 text-[9px]">
          <div className="flex justify-between text-slate-500">
            <span>Garment Manifest Subtotal</span>
            <strong className="text-slate-800">{formatPrice(subtotal)}</strong>
          </div>

          <div className="flex justify-between text-slate-500">
            <span>{shipping?.method || "Shipping"}</span>
            <strong className="text-emerald-600">
              {shippingPrice === 0 ? "FREE" : formatPrice(shippingPrice)}
            </strong>
          </div>

          {hasDiscount && (
            <div className="flex justify-between text-blue-600">
              <span>Vault Pass Deduction ({couponLabel})</span>
              <strong>-{formatPrice(discountAmount)}</strong>
            </div>
          )}

          <div className="flex justify-between text-slate-500">
            <span>Estimated Sales Tax &amp; Import Duties</span>
            <strong className="text-slate-800">
              {formatPrice(estimatedTax)}
            </strong>
          </div>
        </div>

        <div className="flex items-end justify-between py-3">
          <div>
            <p className="text-[8px] font-extrabold tracking-wide text-slate-400">
              TOTAL ALLOCATION
            </p>

            <p className="mt-1 text-[21px] font-extrabold leading-none tracking-[-0.04em] text-slate-900">
              {formatPrice(total)}{" "}
              <span className="text-[7px] font-bold tracking-normal text-slate-400">
                USD NET
              </span>
            </p>
          </div>

          <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-1 text-[7px] font-extrabold text-emerald-600">
            ALL TAXES INCLUDED
          </span>
        </div>

        <button
          type="button"
          onClick={onCompleteOrder}
          disabled={items.length === 0}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-[9px] font-extrabold tracking-wide text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          ♙ COMPLETE ORDER // PAY {formatPrice(total)} →
        </button>

        <p className="mt-2 text-center text-[8px] text-slate-400">
          ◉ Drop reservations are locked for{" "}
          <strong className="text-slate-700">15 minutes.</strong>
        </p>

        <div className="mt-3 rounded-xl border border-slate-200 bg-[#f8fafc] p-3">
          <h3 className="text-[8px] font-extrabold text-slate-800">
            <span className="mr-1 text-blue-600">▣</span>
            NOCTURNAL EXCHANGE PROTOCOL
          </h3>

          <p className="mt-1 text-[8px] leading-relaxed text-slate-500">
            Enjoy 30-day effortless trial with prepaid digital return labels
            included in physical cargo box. Archival pieces must retain intact
            serialized tamper seals.
          </p>
        </div>
      </section>
    </aside>
  );
}