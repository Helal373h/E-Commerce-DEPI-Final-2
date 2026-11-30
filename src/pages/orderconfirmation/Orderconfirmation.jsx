import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import placeholderImg from "/src/assets/placeholder0.png";

const STEPS = ["01 CART", "02 SHIPPING", "03 PAYMENT"];

const card = "rounded-2xl border border-slate-200 bg-white p-5 md:p-6";
const eyebrow = "text-[11px] font-bold tracking-wide text-blue-600";
const heading = "mt-1 font-figtree text-xl font-extrabold text-slate-900";
const primaryBtn =
  "rounded-xl bg-blue-600 px-5 py-3 text-[11px] font-bold text-white hover:bg-blue-700";
const outlineBtn =
  "rounded-xl border border-slate-200 bg-white px-5 py-3 text-[11px] font-bold text-slate-800 hover:bg-slate-50";

function formatPrice(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

function formatDate(value) {
  if (!value) return "Date unavailable";

  return new Date(value).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getPaymentLabel(method) {
  const methods = {
    "card-demo": "Credit / Debit Card (Demo)",
    installments: "Afterpay / Klarna (Demo)",
    crypto: "Web3 Vault Pay (Demo)",
    concierge: "Vault Concierge (Demo)",
  };

  return methods[method] || "Demo Payment";
}

function getFullName(address) {
  return [address?.firstName, address?.lastName].filter(Boolean).join(" ");
}

function getFullAddress(address) {
  return [
    address?.street,
    address?.apartment,
    address?.city,
    address?.state,
    address?.postalCode,
    address?.country,
  ]
    .filter(Boolean)
    .join(", ");
}

// --------------------------------------------------
// Progress Bar
// --------------------------------------------------

function ProgressBar() {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-4 text-[11px] font-bold md:px-12">
        <p>
          <span className="text-blue-600">● ORDER CREATED</span>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-slate-800">SEQUENCE 04</span>
        </p>

        <ol className="flex flex-wrap items-center gap-3 text-slate-400">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}

          <li className="text-blue-600">
            <span className="mr-1 rounded-full bg-blue-600 px-1.5 py-0.5 text-white">
              04
            </span>
            CONFIRMATION
          </li>
        </ol>
      </div>
    </div>
  );
}

// --------------------------------------------------
// Order Hero
// --------------------------------------------------

function OrderHero({ order }) {
  const [copied, setCopied] = useState(false);

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Unable to copy order reference.");
    }
  };

  const customerName = getFullName(order.shippingAddress) || "Customer";

  const location = [order.shippingAddress?.city, order.shippingAddress?.state]
    .filter(Boolean)
    .join(", ");

  return (
    <section className={card}>
      <p className="inline-block rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-600">
        ● ORDER CREATED // DEMO MODE
      </p>

      <span className="ml-3 text-[11px] text-slate-400">STATUS: PENDING</span>

      <h1 className="mt-4 font-figtree text-2xl font-extrabold text-slate-900 md:text-3xl">
        ORDER RECEIVED // AWAITING PROCESSING
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-bold">
        <span className="text-slate-400">ORDER ID:</span>

        <span className="rounded-lg bg-blue-50 px-3 py-1 text-blue-600">
          {order.id}
        </span>

        <button
          type="button"
          onClick={copyReference}
          className="rounded-lg bg-slate-100 px-3 py-1 text-slate-700"
        >
          {copied ? "COPIED ✓" : "COPY REF"}
        </button>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
        Thank you, <strong className="text-slate-900">{customerName}</strong>.
        Your order has been created successfully and is currently waiting for
        processing. Order updates will be associated with your email address:{" "}
        <strong className="text-blue-600">{order.customer?.email}</strong>.
      </p>

      <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-500">
        <span className="rounded-lg bg-slate-100 px-3 py-2">
          ORDER DATE: {formatDate(order.createdAt)}
        </span>

        {location && (
          <span className="rounded-lg bg-slate-100 px-3 py-2">
            DESTINATION: {location}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a href="#tracking" className={primaryBtn}>
          ◎ VIEW ORDER STATUS
        </a>

        <Link to="/collections" className={outlineBtn}>
          CONTINUE SHOPPING →
        </Link>
      </div>
    </section>
  );
}

// --------------------------------------------------
// Dispatch Tracking
// --------------------------------------------------

function DispatchTracking({ order }) {
  const phases = [
    {
      number: "01",
      title: "ORDER CREATED",
      text: "Your order information has been received by the application.",
      status: "done",
    },
    {
      number: "02",
      title: "ORDER PROCESSING",
      text: "This step will be updated when a real order management system is connected.",
      status: "active",
    },
    {
      number: "03",
      title: "SHIPPING",
      text: "Shipping information will appear here after dispatch integration.",
      status: "next",
    },
    {
      number: "04",
      title: "DELIVERED",
      text: "Delivery confirmation will be available after connecting a shipping provider.",
      status: "next",
    },
  ];

  return (
    <section id="tracking" className={card}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className={eyebrow}>✈ ORDER STATUS</p>
          <h2 className={heading}>ORDER TRACKING // DEMO</h2>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[11px]">
          <p className="text-slate-400">CURRENT STATUS</p>

          <p className="mt-1 font-bold text-amber-600">PENDING // DEMO</p>

          <p className="mt-2 text-slate-500">
            Created: {formatDate(order.createdAt)}
          </p>
        </div>
      </div>

      <div className="mt-5 h-1 rounded bg-slate-200">
        <div className="h-1 w-1/4 rounded bg-blue-600" />
      </div>

      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {phases.map((phase) => (
          <li
            key={phase.number}
            className={`rounded-xl border p-4 ${
              phase.status === "done"
                ? "border-emerald-200 bg-emerald-50/40"
                : phase.status === "active"
                  ? "border-blue-600 bg-blue-50/40"
                  : "border-slate-200"
            }`}
          >
            <div className="flex justify-between gap-2 text-[10px] font-bold">
              <span
                className={
                  phase.status === "done"
                    ? "text-emerald-600"
                    : phase.status === "active"
                      ? "text-blue-600"
                      : "text-slate-400"
                }
              >
                PHASE {phase.number}
              </span>

              <span className="text-slate-400">
                {phase.status === "done"
                  ? "CREATED"
                  : phase.status === "active"
                    ? "PENDING"
                    : "UPCOMING"}
              </span>
            </div>

            <h3 className="mt-2 text-xs font-extrabold text-slate-900">
              {phase.title}
            </h3>

            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              {phase.text}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-4 text-[10px] font-bold text-slate-400">
        DEMO TRACKING — NO LIVE CARRIER CONNECTION
      </p>
    </section>
  );
}

// --------------------------------------------------
// Info Box
// --------------------------------------------------

function InfoBox({ title, badge, children }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-[11px] leading-relaxed text-slate-500">
      <div className="mb-2 flex justify-between gap-2 font-bold">
        <span className="text-slate-400">{title}</span>
        <span className="text-blue-600">{badge}</span>
      </div>

      {children}
    </div>
  );
}

// --------------------------------------------------
// Dispatch Security
// --------------------------------------------------

function DispatchSecurity({ order }) {
  const address = order.shippingAddress || {};

  return (
    <section className={`${card} space-y-4`}>
      <div>
        <p className={eyebrow}>DOSSIER // DATA LOG</p>
        <h2 className={heading}>DISPATCH &amp; SECURITY</h2>
      </div>

      <InfoBox title="DELIVERY DESTINATION" badge="SAVED">
        <p className="font-bold text-slate-900">
          {getFullName(address) || "Not provided"}
        </p>

        <p>{getFullAddress(address) || "No address available"}</p>

        <p className="mt-2">Phone: {address.phone || "Not provided"}</p>

        <p>Email: {order.customer?.email || "Not provided"}</p>
      </InfoBox>

      <InfoBox title="LOGISTICS PROTOCOL" badge="SELECTED">
        <p className="font-bold text-slate-900">
          {order.shipping?.method || "Standard Shipping"}
        </p>

        <p>Shipping fee: {formatPrice(order.shipping?.price)}</p>
      </InfoBox>

      <InfoBox title="PAYMENT METHOD" badge="DEMO ONLY">
        <p className="font-bold text-slate-900">
          {getPaymentLabel(order.paymentMethod)}
        </p>

        <p>No actual payment has been processed.</p>
      </InfoBox>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-[11px] text-slate-600">
        <p className="font-bold text-amber-600">DEMO ORDER NOTICE</p>

        <p className="mt-1">
          This order is stored temporarily in the current navigation session. No
          real payment, shipping, or delivery confirmation has taken place.
        </p>
      </div>
    </section>
  );
}

// --------------------------------------------------
// Summary Row
// --------------------------------------------------

function SummaryRow({ label, value, color = "text-slate-900" }) {
  return (
    <div className="flex justify-between gap-3">
      <span>{label}</span>
      <strong className={color}>{value}</strong>
    </div>
  );
}

// --------------------------------------------------
// Purchased Items
// --------------------------------------------------

function PurchasedItems({ order }) {
  const items = order.items || [];

  const subtotal = Number(order.subtotal || 0);
  const discount = Number(order.discount || 0);
  const tax = Number(order.tax || 0);
  const shipping = Number(order.shipping?.price || 0);
  const total = Number(order.total || 0);

  return (
    <section className={card}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className={eyebrow}>PURCHASED MANIFEST</p>

          <h2 className={heading}>ORDER ITEMS ({items.length})</h2>
        </div>

        <span className="rounded-lg bg-amber-50 px-3 py-1 text-[10px] font-bold text-amber-600">
          STATUS: PENDING
        </span>
      </div>

      <ul className="mt-4 space-y-3">
        {items.map((item, index) => {
          const name = item.title || item.name || "URBANOVA ITEM";
          const quantity = Number(item.quantity || 1);
          const price = Number(item.price || 0);

          return (
            <li
              key={item.id || index}
              className="flex gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3"
            >
              <div className="relative shrink-0">
                <img
                  src={item.image || placeholderImg}
                  alt={name}
                  onError={(event) => {
                    event.currentTarget.src = placeholderImg;
                  }}
                  className="h-28 w-20 rounded-lg object-cover"
                />

                <span className="absolute bottom-1 left-1 rounded bg-slate-900 px-1.5 py-0.5 text-[8px] font-bold text-white">
                  QTY: {quantity}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap justify-between gap-3 text-xs font-extrabold text-slate-900">
                  <h3>{name}</h3>

                  <span>{formatPrice(price * quantity)}</span>
                </div>

                <p className="mt-2 text-[10px] text-slate-500">
                  SIZE: {item.size || "N/A"}
                  {" // "}
                  COLOR: {item.color || "N/A"}
                </p>

                <p className="mt-2 text-[10px] text-slate-500">
                  UNIT PRICE: {formatPrice(price)}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 text-[9px] font-bold">
                  {(item.materialBadge || item.material) && (
                    <span className="rounded bg-blue-50 px-2 py-1 text-blue-600">
                      {item.materialBadge || item.material}
                    </span>
                  )}

                  {item.collectionTag && (
                    <span className="rounded bg-slate-200 px-2 py-1 text-slate-600">
                      {item.collectionTag}
                    </span>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[11px] text-slate-500">
        <SummaryRow label="PRODUCTS SUBTOTAL" value={formatPrice(subtotal)} />

        <SummaryRow
          label="SHIPPING"
          value={shipping === 0 ? "FREE" : formatPrice(shipping)}
          color="text-emerald-600"
        />

        {discount > 0 && (
          <SummaryRow
            label="COUPON DISCOUNT"
            value={`-${formatPrice(discount)}`}
            color="text-emerald-600"
          />
        )}

        <SummaryRow label="ESTIMATED TAX" value={formatPrice(tax)} />

        <div className="flex items-end justify-between gap-3 border-t border-slate-200 pt-3">
          <div>
            <p className="text-sm font-extrabold text-slate-900">ORDER TOTAL</p>

            <p className="text-[9px] font-bold text-amber-600">
              PENDING // DEMO ORDER
            </p>
          </div>

          <p className="text-2xl font-extrabold text-slate-900">
            {formatPrice(total)}
          </p>
        </div>
      </div>
    </section>
  );
}

// --------------------------------------------------
// Member Access
// --------------------------------------------------

function MemberAccess() {
  return (
    <section
      className={`${card} flex flex-wrap items-center justify-between gap-5`}
    >
      <div className="max-w-2xl">
        <p className={eyebrow}>URBANOVA MEMBER AREA</p>

        <h2 className={heading}>THANK YOU FOR CHOOSING URBANOVA</h2>

        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Your order details have been prepared. You can continue exploring our
          collections while we work on connecting the complete order management
          system.
        </p>
      </div>

      <Link to="/collections" className={primaryBtn}>
        EXPLORE COLLECTIONS →
      </Link>
    </section>
  );
}

// --------------------------------------------------
// Support Cards
// --------------------------------------------------

function SupportCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <section className={card}>
        <p className={eyebrow}>CUSTOMER SUPPORT</p>

        <h2 className={heading}>NEED HELP WITH YOUR ORDER?</h2>

        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          If you have questions about your order, please contact the store
          support team.
        </p>

        <div className="mt-4">
          <Link to="/" className={primaryBtn}>
            BACK TO HOME
          </Link>
        </div>
      </section>

      <section className={card}>
        <p className="text-[11px] font-bold tracking-wide text-emerald-600">
          ORDER INFORMATION
        </p>

        <h2 className={heading}>KEEP YOUR ORDER REFERENCE</h2>

        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Keep your order number available if you need to refer to this order
          later.
        </p>

        <div className="mt-4 rounded-lg bg-slate-50 p-3 text-[11px] font-bold text-slate-600">
          ORDER MANAGEMENT: DEMO VERSION
        </div>
      </section>
    </div>
  );
}

// --------------------------------------------------
// Main Page
// --------------------------------------------------

export default function OrderConfirmationPage() {
  const location = useLocation();

  const order = location.state?.order;

  // لو الصفحة اتفتحت من غير بيانات طلب
  if (!order) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f9fb] px-5">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="text-4xl">📦</div>

          <h1 className="mt-4 text-xl font-extrabold text-slate-900">
            NO ORDER FOUND
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            There is no order information available. Please add products to your
            cart and complete the checkout process first.
          </p>

          <Link to="/collections" className={`${primaryBtn} mt-6 inline-block`}>
            EXPLORE PRODUCTS →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fb] pb-14 font-dm">
      <ProgressBar />

      <main className="mx-auto max-w-[1280px] space-y-5 px-5 pt-6 md:px-12">
        <OrderHero order={order} />

        <DispatchTracking order={order} />

        <div className="grid items-start gap-5 lg:grid-cols-[2fr_3fr]">
          <DispatchSecurity order={order} />

          <PurchasedItems order={order} />
        </div>

        <MemberAccess />

        <SupportCards />
      </main>
    </div>
  );
}
