<<<<<<< HEAD
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import TopProgressStepper from "./components/shipping-dispatch/TopProgressStepper";
import ContactDossier from "./components/shipping-dispatch/ContactDossier";
import DispatchDestination from "./components/shipping-dispatch/DispatchDestination";
import LogisticsFrequency from "./components/shipping-dispatch/LogisticsFrequency";
import PaymentProtocol from "./components/shipping-dispatch/PaymentProtocol";
import ManifestOrderSummary from "./components/shipping-dispatch/ManifestOrderSummary";

function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const cartData = location.state || {};
  const items = cartData.items || [];
  const appliedCoupon = cartData.appliedCoupon || null;
  const taxRate = cartData.taxRate ?? 0.08;

  const [customer, setCustomer] = useState({
    email: "",
  });

  const [shippingAddress, setShippingAddress] = useState({
    firstName: "",
    lastName: "",
    street: "",
    apartment: "",
    city: "",
    state: "",
    postalCode: "",
    phone: "",
    country: "United States",
  });

  const [shipping, setShipping] = useState({
    method: "PRIORITY AIR DROP",
    price: 0,
  });

  const [paymentMethod, setPaymentMethod] = useState("card-demo");

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddressChange = (event) => {
    const { name, value } = event.target;

    setShippingAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      alert("Your cart is empty. Please return to your cart.");
      navigate("/cart");
      return;
    }

    if (!customer.email.trim() || !/^\S+@\S+\.\S+$/.test(customer.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const requiredFields = [
      shippingAddress.firstName,
      shippingAddress.lastName,
      shippingAddress.street,
      shippingAddress.city,
      shippingAddress.postalCode,
      shippingAddress.phone,
    ];

    if (requiredFields.some((field) => !field.trim())) {
      alert("Please complete all required shipping fields.");
      return;
    }

    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const discount = appliedCoupon
      ? subtotal * (appliedCoupon.discountPercent / 100)
      : 0;

    const tax = subtotal * taxRate;

    const total = Math.max(0, subtotal + tax - discount + shipping.price);

    const order = {
      id: `URB-${Date.now()}`,
      customer,
      shippingAddress,
      shipping,
      paymentMethod,
      items,
      subtotal,
      discount,
      tax,
      total,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    navigate("/order-confirmation", {
      state: { order },
    });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <TopProgressStepper />

      <main className="mx-auto max-w-[1280px] px-5 py-8 md:px-12">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[0.2em] text-blue-600">
            URBANOVA // SECURE CHECKOUT
          </p>

          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 md:text-3xl">
            Complete Your Order
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Review your details and prepare your order.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0 space-y-5">
            <ContactDossier
              customer={customer}
              onCustomerChange={handleCustomerChange}
            />

            <DispatchDestination
              shippingAddress={shippingAddress}
              onAddressChange={handleAddressChange}
            />

            <LogisticsFrequency
              shipping={shipping}
              onShippingChange={setShipping}
            />

            <PaymentProtocol
              paymentMethod={paymentMethod}
              onPaymentChange={setPaymentMethod}
            />
          </div>

          <div className="min-w-0 lg:sticky lg:top-6">
            <ManifestOrderSummary
              shipping={shipping}
              onCompleteOrder={handlePlaceOrder}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default CheckoutPage;
=======
import React from "react";
import productImage from "/src/assets/placeholder0.png";

const Icon = ({ name, className = "h-4 w-4", strokeWidth = 1.8 }) => {
    const common = {
        className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
    };

    switch (name) {
        case "lock":
            return (
                <svg {...common}>
                    <rect x="4.5" y="10" width="15" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    <path d="M12 14v3" />
                </svg>
            );
        case "manifest":
            return (
                <svg {...common}>
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <path d="M8 8h8M8 12h8M8 16h5" />
                </svg>
            );
        case "check-circle":
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8.5 12 2.2 2.2 4.8-5" />
                </svg>
            );
        case "check":
            return (
                <svg {...common}>
                    <path d="m5 12 4 4L19 6" />
                </svg>
            );
        case "chevron-down":
            return (
                <svg {...common}>
                    <path d="m6 9 6 6 6-6" />
                </svg>
            );
        case "card":
            return (
                <svg {...common}>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 10h18M7 15h4" />
                </svg>
            );
        case "shield":
            return (
                <svg {...common}>
                    <path d="M12 3 19 6v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6l7-3Z" />
                    <path d="m9 12 2 2 4-4" />
                </svg>
            );
        case "package":
            return (
                <svg {...common}>
                    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
                    <path d="m4.5 7.7 7.5 4.2 7.5-4.2M12 12v9M8 5.2l8 4.5" />
                </svg>
            );
        case "verified":
            return (
                <svg {...common}>
                    <path d="m12 3 2.1 1.5 2.6-.1 1.1 2.4 2.2 1.4-.6 2.5.6 2.5-2.2 1.4-1.1 2.4-2.6-.1L12 21l-2.1-1.5-2.6.1-1.1-2.4L4 15.8l.6-2.5L4 10.8l2.2-1.4 1.1-2.4 2.6.1L12 3Z" />
                    <path d="m8.8 12 2.1 2.1 4.4-4.4" />
                </svg>
            );
        case "clock":
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                </svg>
            );
        case "document":
            return (
                <svg {...common}>
                    <path d="M6 3h8l4 4v14H6z" />
                    <path d="M14 3v5h5M9 12h6M9 16h6" />
                </svg>
            );
        case "globe":
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                </svg>
            );
        default:
            return null;
    }
};

const SectionHeading = ({ number, title, trailing }) => (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex min-w-0 items-center gap-2">
            <span className="rounded border border-[#D8E6FF] bg-[#EFF5FF] px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.08em] text-[#3478F6]">
                [{number}]
            </span>
            <h2 className="text-[13px] font-extrabold leading-none tracking-[-0.025em] text-[#182033]">
                {title}
            </h2>
        </div>
        {trailing ? <div className="ml-auto">{trailing}</div> : null}
    </div>
);

const Field = ({
    label,
    value,
    className = "",
    valueClassName = "",
    trailing,
}) => (
    <div className={className}>
        <div className="mb-1.5 flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.055em] text-[#667085]">
            <span>{label}</span>
        </div>
        <div
            className={`flex h-[34px] items-center justify-between rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3 text-[10px] font-medium text-[#273044] ${valueClassName}`}
        >
            <span className="truncate">{value}</span>
            {trailing}
        </div>
    </div>
);

const CheckMark = ({ checked = true, className = "" }) => (
    <span
        className={`inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-[4px] border ${
            checked
                ? "border-[#3478F6] bg-[#3478F6] text-white"
                : "border-[#D8DEE8] bg-white"
        } ${className}`}
    >
        {checked ? (
            <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
        ) : null}
    </span>
);

const RadioMark = ({ selected = false }) => (
    <span
        className={`inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border ${selected ? "border-[#3478F6] bg-[#3478F6]" : "border-[#DDE3EB] bg-white"}`}
    >
        {selected ? (
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
        ) : null}
    </span>
);

const DeliveryOption = ({
    selected,
    title,
    badge,
    description,
    price,
    oldPrice,
}) => (
    <div
        className={`flex min-h-[50px] items-center gap-2.5 rounded-xl border px-3 py-2.5 ${
            selected
                ? "border-[1.5px] border-[#3478F6] bg-[#FAFCFF]"
                : "border-[#E6EAF0] bg-white"
        }`}
    >
        <RadioMark selected={selected} />
        <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[9px] font-extrabold uppercase tracking-[-0.015em] text-[#202A3D]">
                    {title}
                </span>
                {badge ? (
                    <span
                        className={`rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide ${selected ? "bg-[#E8F1FF] text-[#3478F6]" : "bg-[#EFF3F8] text-[#617087]"}`}
                    >
                        {badge}
                    </span>
                ) : null}
            </div>
            <p className="mt-1 text-[8px] leading-[1.35] text-[#7A8495]">
                {description}
            </p>
        </div>
        <div className="ml-1 flex shrink-0 flex-col items-end gap-0.5">
            {oldPrice ? (
                <span className="text-[8px] text-[#A7B0BE] line-through">
                    {oldPrice}
                </span>
            ) : null}
            <span
                className={`whitespace-nowrap text-[9px] font-extrabold ${selected ? "text-[#3478F6]" : "text-[#202A3D]"}`}
            >
                {price}
            </span>
        </div>
    </div>
);

const ProductRow = ({ name, description, tag, price, imageAlt }) => (
    <div className="flex gap-3 border-b border-[#E8ECF2] py-3 last:border-b-0">
        <div className="relative h-[62px] w-[62px] shrink-0 overflow-hidden rounded-xl border border-[#202A3D]/10 bg-[#10151D]">
            <img
                src={productImage}
                alt={imageAlt}
                className="h-full w-full object-cover"
            />
        </div>
        <div className="min-w-0 flex-1 pt-1">
            <div className="flex items-start justify-between gap-2">
                <h3 className="max-w-[190px] text-[9px] font-extrabold uppercase leading-[1.35] tracking-[-0.01em] text-[#202A3D]">
                    {name}
                </h3>
                <span className="shrink-0 whitespace-nowrap text-[9px] font-extrabold text-[#182033]">
                    {price}
                </span>
            </div>
            <p className="mt-1 text-[8px] leading-[1.35] text-[#8590A0]">
                {description}
            </p>
            <span className="mt-1.5 inline-flex rounded border border-[#DDE8FA] bg-[#F0F5FD] px-1.5 py-0.5 font-mono text-[7px] font-bold tracking-wide text-[#3478F6]">
                {tag}
            </span>
        </div>
    </div>
);

const AssuranceCard = ({ icon, title, description }) => (
    <div className="flex min-h-[54px] items-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-2.5 py-2">
        <span className="text-[#3478F6]">
            <Icon name={icon} className="h-[15px] w-[15px]" />
        </span>
        <div className="min-w-0">
            <h3 className="text-[8px] font-extrabold uppercase leading-[1.25] text-[#202A3D]">
                {title}
            </h3>
            <p className="mt-0.5 text-[7px] leading-[1.3] text-[#8490A0]">
                {description}
            </p>
        </div>
    </div>
);

export default function CheckOutPage() {
    return (
        <div className="w-full bg-[#F8FAFC] text-[#182033]">
            {/* Checkout progress and static vault hold indicator */}
            <div className="border-y border-[#E8ECF2] bg-white">
                <div className="mx-auto flex min-h-[60px] max-w-[1320px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-7">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[8px] font-semibold uppercase tracking-[0.035em] text-[#8A94A4] sm:text-[9px]">
                        <span className="flex items-center gap-1.5 text-[#667085]">
                            <span className="flex h-3 w-3 items-center justify-center rounded-full bg-[#D1FAE5] text-[#059669]">
                                <Icon
                                    name="check"
                                    className="h-2 w-2"
                                    strokeWidth={3}
                                />
                            </span>
                            01 CART
                        </span>
                        <span className="text-[#C5CBD4]">/</span>
                        <span className="flex items-center gap-1.5 rounded-full border border-[#CFE0FF] bg-[#EFF5FF] px-2 py-1 font-bold text-[#3478F6]">
                            <span className="flex h-3 w-3 items-center justify-center rounded-full bg-[#3478F6] text-[7px] text-white">
                                2
                            </span>
                            02 SHIPPING &amp; DISPATCH
                        </span>
                        <span className="text-[#C5CBD4]">/</span>
                        <span>03 PAYMENT MATRIX</span>
                        <span className="text-[#C5CBD4]">/</span>
                        <span>04 CONFIRMATION</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg border border-[#DCE8FF] bg-[#F3F7FF] px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.025em] text-[#64748B]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3478F6]" />
                        <span>VAULT HOLD ACTIVE:</span>
                        <span className="rounded border border-[#C8DAFF] bg-white px-1.5 py-0.5 font-mono text-[#3478F6]">
                            14:58
                        </span>
                        <span className="hidden h-3 border-l border-[#D8E2F2] sm:block" />
                        <span className="hidden sm:inline">
                            SECURE ID:{" "}
                            <span className="text-[#3478F6]">#URB-8492</span>
                        </span>
                    </div>
                </div>
            </div>

            {/* Main checkout content */}
            <main className="mx-auto min-h-[1540px] max-w-[1320px] px-5 pb-20 pt-5 sm:px-7">
                <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[minmax(0,1.45fr)_minmax(280px,1fr)] md:gap-5 lg:gap-8">
                    <div className="flex min-w-0 flex-col gap-4">
                        {/* 01 Contact dossier */}
                        <section className="rounded-xl border border-[#E5EAF0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.035)]">
                            <SectionHeading
                                number="01"
                                title="CONTACT DOSSIER"
                                trailing={
                                    <span className="text-[8px] font-bold uppercase tracking-[0.02em] text-[#3478F6]">
                                        HAVE A VAULT ACCOUNT? LOG IN
                                    </span>
                                }
                            />
                            <div>
                                <div className="mb-1.5 flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.055em] text-[#667085]">
                                    COMMUNICATION ADDRESS{" "}
                                    <span className="text-[#F04438]">*</span>
                                </div>
                                <div className="flex h-[34px] items-center justify-between rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3 text-[10px] font-medium text-[#273044]">
                                    <span>alexander.vance@nocturne.studio</span>
                                    <Icon
                                        name="check-circle"
                                        className="h-3.5 w-3.5 text-[#10A979]"
                                    />
                                </div>
                            </div>
                            <div className="mt-3 flex items-start gap-2 text-[9px] leading-[1.45] text-[#697588]">
                                <CheckMark />
                                <p>
                                    Transcribe this terminal for priority
                                    nocturnal access keys, secret lookbook
                                    drops, and unlisted archive drops.
                                </p>
                            </div>
                        </section>

                        {/* 02 Dispatch destination */}
                        <section className="rounded-xl border border-[#E5EAF0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.035)]">
                            <SectionHeading
                                number="02"
                                title="DISPATCH DESTINATION"
                                trailing={
                                    <span className="text-[8px] font-semibold uppercase tracking-[0.04em] text-[#8590A0]">
                                        GLOBAL TACTICAL CARGO
                                    </span>
                                }
                            />
                            <div className="flex flex-col gap-2.5">
                                <Field
                                    label="TERRITORY / HUB"
                                    value="UNITED STATES (CONUS & APO HUBS)"
                                    trailing={
                                        <Icon
                                            name="chevron-down"
                                            className="h-3.5 w-3.5 text-[#8A94A4]"
                                        />
                                    }
                                />
                                <div className="grid grid-cols-2 gap-2.5">
                                    <Field
                                        label="FIRST NAME"
                                        value="Alexander"
                                    />
                                    <Field label="LAST NAME" value="Vance" />
                                </div>
                                <Field
                                    label="STREET ADDRESS / RESIDENCE"
                                    value="744 S San Pedro St"
                                />
                                <Field
                                    label="APT / SUITE / SECURITY GATE CODE (OPTIONAL)"
                                    value="Floor 4, Studio 408"
                                />
                                <div className="grid grid-cols-3 gap-2.5">
                                    <Field
                                        label="METRO / CITY"
                                        value="Los Angeles"
                                    />
                                    <Field
                                        label="STATE / PROVINCE"
                                        value="California (CA)"
                                        trailing={
                                            <Icon
                                                name="chevron-down"
                                                className="h-3 w-3 text-[#8A94A4]"
                                            />
                                        }
                                    />
                                    <Field label="POSTAL CODE" value="90014" />
                                </div>
                                <div>
                                    <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.055em] text-[#667085]">
                                        SMS LOGISTICS DISPATCH LINE
                                    </div>
                                    <div className="flex h-[34px] overflow-hidden rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] text-[10px] font-medium text-[#273044]">
                                        <span className="flex shrink-0 items-center border-r border-[#E5EAF0] bg-[#F1F4F8] px-3 text-[9px] text-[#7D8797]">
                                            +1 (US)
                                        </span>
                                        <span className="flex items-center px-3">
                                            213-555-0194
                                        </span>
                                    </div>
                                    <p className="mt-1.5 text-[8px] leading-[1.35] text-[#8A94A4]">
                                        Direct courier telemetry updates
                                        transmitted via encrypted SMS prior to
                                        handoff.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* 03 Logistics frequency */}
                        <section className="rounded-xl border border-[#E5EAF0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.035)]">
                            <SectionHeading
                                number="03"
                                title="LOGISTICS FREQUENCY"
                                trailing={
                                    <span className="rounded-full bg-[#EFF5FF] px-2 py-1 text-[8px] font-bold uppercase tracking-[0.035em] text-[#3478F6]">
                                        INSURED CARGO
                                    </span>
                                }
                            />
                            <div className="flex flex-col gap-2">
                                <DeliveryOption
                                    title="STANDARD VAULT COURIER"
                                    badge="3–5 DAYS"
                                    description="Carbon-neutral transit in tamper-proof matte black archival packaging."
                                    price="FREE"
                                />
                                <DeliveryOption
                                    selected
                                    title="PRIORITY AIR DROP"
                                    badge="PROMO APPLIED"
                                    description="Guaranteed airborne release within 12h. Direct tarmac transfer."
                                    oldPrice="$18.00"
                                    price="FREE"
                                />
                                <DeliveryOption
                                    title="SATURDAY NOCTURNAL HAND DELIVERY"
                                    badge="NYC / TYO / BLN"
                                    description="Dedicated uniformed operative drop between 20:00 - 02:00 local time."
                                    price="+$35.00"
                                />
                            </div>
                        </section>

                        {/* 04 Payment protocol */}
                        <section className="rounded-xl border border-[#E5EAF0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.035)]">
                            <SectionHeading
                                number="04"
                                title="PAYMENT PROTOCOL"
                                trailing={
                                    <span className="flex items-center gap-1 text-[7px] font-semibold uppercase tracking-[0.025em] text-[#748195]">
                                        <Icon
                                            name="lock"
                                            className="h-3 w-3 text-[#10A979]"
                                        />
                                        256-BIT QUANTUM LEVEL ENCRYPTION
                                    </span>
                                }
                            />
                            <div className="rounded-xl border-[1.5px] border-[#3478F6] p-3">
                                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <RadioMark selected />
                                        <span className="text-[9px] font-extrabold uppercase tracking-[-0.01em] text-[#202A3D]">
                                            CREDIT / ARCHIVAL CHARGE CARD
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="rounded bg-[#F0F4F9] px-1.5 py-1 text-[7px] font-extrabold text-[#516074]">
                                            VISA
                                        </span>
                                        <span className="rounded bg-[#F0F4F9] px-1.5 py-1 text-[7px] font-extrabold text-[#516074]">
                                            MC
                                        </span>
                                        <span className="rounded bg-[#F0F4F9] px-1.5 py-1 text-[7px] font-extrabold text-[#516074]">
                                            AMEX
                                        </span>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Field
                                        label="CARD NUMBER"
                                        value="4242 8819 0293 9811"
                                        valueClassName="font-mono tracking-[0.035em]"
                                        trailing={
                                            <Icon
                                                name="card"
                                                className="h-3.5 w-3.5 text-[#3478F6]"
                                            />
                                        }
                                    />
                                    <div className="grid grid-cols-3 gap-2">
                                        <Field
                                            label="EXPIRATION"
                                            value="08/28"
                                            valueClassName="font-mono"
                                        />
                                        <Field
                                            label="CVC / CVV"
                                            value="842"
                                            valueClassName="font-mono"
                                        />
                                        <Field
                                            label="ISSUING HUB"
                                            value="US / CA"
                                            valueClassName="bg-[#F1F4F8] font-mono tracking-[0.06em] text-[#7D8797]"
                                        />
                                    </div>
                                    <Field
                                        label="CARDHOLDER ENTITY NAME"
                                        value="ALEXANDER VANCE"
                                    />
                                </div>
                                <div className="mt-2.5 flex items-center gap-2 text-[9px] text-[#697588]">
                                    <CheckMark />
                                    <span>
                                        Billing matches dispatch address
                                        automatically
                                    </span>
                                </div>
                            </div>
                        </section>

                        {/* Security assurance cards */}
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                            <AssuranceCard
                                icon="shield"
                                title="256-BIT QUANTUM SHIELD"
                                description="Military grade data transit"
                            />
                            <AssuranceCard
                                icon="package"
                                title="TAMPER-EVIDENT SEALS"
                                description="Serialized RFID lock cables"
                            />
                            <AssuranceCard
                                icon="verified"
                                title="ARCHIVAL AUTHENTICITY"
                                description="Certificate with NFC verification"
                            />
                        </div>
                    </div>

                    {/* Manifest / order summary */}
                    <aside className="min-w-0 rounded-xl border border-[#E1E6ED] bg-white p-4 shadow-[0_2px_4px_rgba(16,24,40,0.10)] ">
                        <div className="mb-1 flex items-center justify-between gap-2 border-b border-[#E8ECF2] pb-3">
                            <div className="flex items-center gap-2">
                                <Icon
                                    name="manifest"
                                    className="h-4 w-4 text-[#3478F6]"
                                />
                                <h2 className="text-[12px] font-extrabold tracking-[-0.02em] text-[#182033]">
                                    MANIFEST // 03 ITEMS
                                </h2>
                            </div>
                            <span className="text-[8px] font-bold uppercase tracking-[0.025em] text-[#3478F6]">
                                EDIT CART
                            </span>
                        </div>

                        <div>
                            <ProductRow
                                name="VEKTOR MODULAR SHELL PARKA"
                                description="Onyx Black // Gore-Tex Pro Modular"
                                tag="DROP: VAULT-07"
                                price="$380.00"
                                imageAlt="Vektor modular shell parka"
                            />
                            <ProductRow
                                name="KURO WIDE-LEG PLEATED CARGO"
                                description="Ghost Bone // Heavy Tactical Cordura"
                                tag="RESTOCK ARCHIVE"
                                price="$240.00"
                                imageAlt="Kuro wide-leg pleated cargo"
                            />
                            <ProductRow
                                name="TACTICAL RIBBED ZIP KNIT"
                                description="Pitch Black // Seamless Compression Merino"
                                tag="SEASON 24"
                                price="$210.00"
                                imageAlt="Tactical ribbed zip knit"
                            />
                        </div>

                        <div className="space-y-2 border-b border-[#E8ECF2] py-3 text-[9px]">
                            <div className="flex items-center justify-between gap-2 text-[#687487]">
                                <span>Garment Manifest Subtotal</span>
                                <span className="font-extrabold text-[#202A3D]">
                                    $830.00
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-2 text-[#687487]">
                                <span className="flex flex-wrap items-center gap-1">
                                    Priority Airborne Dispatch{" "}
                                    <span className="rounded border border-[#D9E7FF] bg-[#F2F7FF] px-1 py-0.5 text-[7px] font-bold text-[#3478F6]">
                                        OVER $200
                                    </span>
                                </span>
                                <span className="font-extrabold text-[#10A979]">
                                    FREE
                                </span>
                            </div>
                        </div>

                        <div className="py-3">
                            <div className="flex items-end justify-between gap-2">
                                <div>
                                    <p className="text-[8px] font-bold uppercase tracking-[0.08em] text-[#8A94A4]">
                                        TOTAL ALLOCATION
                                    </p>
                                    <div className="mt-0.5 flex items-baseline gap-2">
                                        <span className="text-[21px] font-black leading-none tracking-[-0.055em] text-[#111827]">
                                            $813.40
                                        </span>
                                        <span className="text-[7px] font-semibold uppercase text-[#8A94A4]">
                                            USD NET
                                        </span>
                                    </div>
                                </div>
                                <span className="mb-0.5 rounded-md border border-[#B8F0D8] bg-[#ECFDF5] px-2 py-1 text-[7px] font-extrabold uppercase tracking-[0.035em] text-[#079768]">
                                    ALL TAXES INCLUDED
                                </span>
                            </div>
                        </div>

                        <div className="flex h-[40px] items-center justify-center gap-2 rounded-xl bg-[#3478F6] px-3 text-center text-[9px] font-extrabold uppercase tracking-[0.045em] text-white shadow-[0_4px_8px_rgba(52,120,246,0.22)]">
                            <Icon name="lock" className="h-3.5 w-3.5" />
                            COMPLETE ORDER // PAY $813.40{" "}
                            <span className="text-[14px] leading-none">→</span>
                        </div>
                        <p className="mt-2 flex items-center justify-center gap-1 text-[8px] text-[#8A94A4]">
                            <Icon
                                name="clock"
                                className="h-2.5 w-2.5 text-[#3478F6]"
                            />
                            Drop reservations are locked for{" "}
                            <strong className="font-extrabold text-[#354052]">
                                15 minutes.
                            </strong>
                        </p>

                        <div className="mt-4 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-3">
                            <div className="mb-1 flex items-center gap-1.5 text-[8px] font-extrabold uppercase tracking-[0.015em] text-[#273044]">
                                <Icon
                                    name="document"
                                    className="h-3 w-3 text-[#3478F6]"
                                />
                                NOCTURNAL EXCHANGE PROTOCOL
                            </div>
                            <p className="text-[8px] leading-[1.55] text-[#818C9D]">
                                Enjoy 30-day effortless trial with prepaid
                                digital return labels included in physical cargo
                                box. Archival pieces must retain intact
                                serialized tamper seals.
                            </p>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
}
>>>>>>> 55c8dbc2648a6f85c5dec491fa1e05e1acaca985
