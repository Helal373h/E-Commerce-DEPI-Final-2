import React, { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { formatPrice } from "./../../services/Functionalities";
import { products } from "../../data/products";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router";

// -----------------------------------------------------------------------------
// Consts
// -----------------------------------------------------------------------------
const CHECKOUT_STORAGE_KEY = "depi_checkout_state";

const CHECKOUT_STAGES = [
    { number: "01", label: "CART", status: "complete" },
    { number: "02", label: "SHIPPING & DISPATCH", status: "active" },
    { number: "03", label: "PAYMENT MATRIX", status: "upcoming" },
    { number: "04", label: "CONFIRMATION", status: "upcoming" },
];

const LOGISTICS_OPTIONS = [
    {
        title: "STANDARD VAULT COURIER",
        tag: "3–5 DAYS",
        description:
            "Carbon-neutral transit in tamper-proof matte black archival packaging.",
        price: "FREE",
    },
    {
        title: "PRIORITY AIR DROP",
        tag: "1–2 DAYS",
        promo: "PROMO APPLIED",
        description:
            "Guaranteed airborne release within 12h. Direct tarmac transfer.",
        oldPrice: "$18.00",
        price: "FREE",
    },
];

const INITIALINPUTDATA = {
    email: { value: undefined, optional: false },
    territory: { value: "us", optional: false },
    first_name: { value: undefined, optional: false },
    last_name: { value: undefined, optional: false },
    street_address: { value: undefined, optional: false },
    apt_suite: { value: undefined, optional: true },
    metro_city: { value: "Los Angeles", optional: false },
    state: { value: "ca", optional: false },
    postal_code: { value: "90014", optional: false },
    country_code: { value: "+1", optional: false },
    sms_line: { value: undefined, optional: false },
    logistics_frequency: { value: "PRIORITY AIR DROP", optional: false },
    card_number: { value: undefined, optional: false },
    expiration: { value: undefined, optional: false },
    cvc: { value: undefined, optional: false },
    cardholder: { value: undefined, optional: false },
};

const FREE_SHIPPING_THRESHOLD = 300;
const SHIPPING_COST = 50;

const getQtyKey = (item) => ("quantity" in item ? "quantity" : "qty");
const getQty = (item) => item[getQtyKey(item)] ?? 1;
const getId = (item) => item.id ?? item.sku ?? item.title ?? item.name;
const getPrice = (item) => Number(item.price) || 0;

const MANIFEST_ITEMS = products.slice(0, 3);

function calculateDiscountAmount(subtotal, appliedCoupon, passedDiscount) {
    const percent = Number(
        appliedCoupon?.discountPercent ??
            appliedCoupon?.percentage ??
            appliedCoupon?.discount ??
            0,
    );
    const fixed = Number(appliedCoupon?.amount ?? 0);

    const computed = appliedCoupon
        ? percent > 0
            ? subtotal * (percent / 100)
            : fixed
        : 0;

    const explicit = Number(passedDiscount ?? 0);
    return explicit > 0 ? explicit : computed;
}

// -----------------------------------------------------------------------------
// Components
// -----------------------------------------------------------------------------
function SectionCard({ number, title, rightContent, children }) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] md:p-5">
            <header className="mb-4 flex min-w-0 items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 rounded bg-blue-50 px-1.5 py-1 font-mono text-[10px] font-bold tracking-wide text-blue-600">
                        [{number}]
                    </span>
                    <h2 className="truncate text-[13px] font-extrabold tracking-[-0.02em] text-slate-800">
                        {title}
                    </h2>
                </div>
                {rightContent ? (
                    <div className="shrink-0 text-right text-[9px] font-bold uppercase tracking-wide text-slate-400">
                        {rightContent}
                    </div>
                ) : null}
            </header>
            {children}
        </section>
    );
}

function ExpressCheckoutMatrix() {
    return (
        <nav
            aria-label="Checkout progress"
            className="flex flex-wrap items-center gap-x-2 gap-y-2"
        >
            {CHECKOUT_STAGES.map((stage, index) => (
                <React.Fragment key={stage.number}>
                    {index > 0 ? (
                        <span
                            aria-hidden="true"
                            className="text-[10px] text-slate-300"
                        >
                            /
                        </span>
                    ) : null}
                    <div
                        aria-current={
                            stage.status === "active" ? "step" : undefined
                        }
                        className={`flex items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-extrabold tracking-[0.04em] ${
                            stage.status === "active"
                                ? "border border-blue-200 bg-blue-50 text-blue-600"
                                : stage.status === "complete"
                                  ? "text-slate-500"
                                  : "text-slate-400"
                        }`}
                    >
                        {stage.status === "complete" ? (
                            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-100 text-[9px] text-emerald-600">
                                ✓
                            </span>
                        ) : stage.status === "active" ? (
                            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-blue-600 text-[8px] text-white">
                                2
                            </span>
                        ) : null}
                        {stage.status === "upcoming" ? (
                            <span>{stage.number}</span>
                        ) : null}
                        <span>{stage.label}</span>
                    </div>
                </React.Fragment>
            ))}
        </nav>
    );
}

function TopProgressStepper() {
    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-12">
                <ExpressCheckoutMatrix />
                <div className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wide text-slate-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    <span>Vault hold active:</span>
                    <span className="rounded border border-blue-200 bg-white px-1.5 py-0.5 font-mono text-blue-600">
                        14:58
                    </span>
                    <span className="hidden h-3 w-px bg-slate-200 sm:block" />
                    <span className="hidden text-slate-400 sm:inline">
                        Secure ID:{" "}
                        <span className="text-blue-600">#WRB-8492</span>
                    </span>
                </div>
            </div>
        </header>
    );
}

function DestinationField({ id, label, placeholder, value, onChange }) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-1.5 block text-[9px] font-extrabold uppercase tracking-wide text-slate-500"
            >
                {label}
            </label>
            <input
                placeholder={placeholder}
                id={id}
                value={value ?? ""}
                onChange={(e) => onChange?.(id, e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-[10px] font-medium text-slate-700 outline-none"
            />
        </div>
    );
}

function DispatchDestination({ handleInputChange }) {
    const [formData, setFormData] = useState({
        territory: "us",
        first_name: "",
        last_name: "",
        street_address: "",
        apt_suite: "",
        metro_city: "Los Angeles",
        state: "ca",
        postal_code: "90014",
        country_code: "+1",
        sms_line: "",
    });

    const handleChange = (name, value) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (typeof handleInputChange === "function") {
            handleInputChange(name, value);
        }
    };

    return (
        <SectionCard
            number="02"
            title="DISPATCH DESTINATION"
            rightContent="GLOBAL TACTICAL CARGO"
        >
            <div className="space-y-3">
                <div>
                    <label
                        htmlFor="territory"
                        className="mb-1.5 block text-[9px] font-extrabold uppercase tracking-wide text-slate-500"
                    >
                        Territory / Hub
                    </label>
                    <select
                        id="territory"
                        value={formData.territory}
                        onChange={(e) =>
                            handleChange("territory", e.target.value)
                        }
                        className="h-10 w-full mr-2 rounded-xl border border-slate-200 bg-slate-50 px-3 text-[10px] font-medium text-slate-700 outline-none"
                    >
                        <option value="us">
                            UNITED STATES (CONUS &amp; APO HUBS)
                        </option>
                        <option value="ca">CANADA</option>
                        <option value="mx">MEXICO</option>
                        <option value="uk">UNITED KINGDOM</option>
                        <option value="eu">EUROPEAN UNION</option>
                        <option value="au">AUSTRALIA &amp; NEW ZEALAND</option>
                        <option value="apac">ASIA PACIFIC</option>
                        <option value="mea">MIDDLE EAST &amp; AFRICA</option>
                        <option value="sa">SOUTH AMERICA</option>
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-3 max-md:grid-cols-1">
                    <DestinationField
                        id="first_name"
                        label="First name"
                        value={formData.first_name}
                        onChange={handleChange}
                    />
                    <DestinationField
                        id="last_name"
                        label="Last name"
                        value={formData.last_name}
                        onChange={handleChange}
                    />
                </div>

                <DestinationField
                    id="street_address"
                    label="Street address / Residence"
                    value={formData.street_address}
                    onChange={handleChange}
                />
                <DestinationField
                    id="apt_suite"
                    label="Apt / Suite / Security gate code (optional)"
                    value={formData.apt_suite}
                    onChange={handleChange}
                />

                <div className="grid grid-cols-3 gap-3 max-md:grid-cols-1">
                    <DestinationField
                        id="metro_city"
                        label="Metro / City"
                        value={formData.metro_city}
                        onChange={handleChange}
                    />
                    <div>
                        <label
                            htmlFor="state"
                            className="mb-1.5 block text-[9px] font-extrabold uppercase tracking-wide text-slate-500"
                        >
                            State / Province
                        </label>
                        <select
                            id="state"
                            value={formData.state}
                            onChange={(e) =>
                                handleChange("state", e.target.value)
                            }
                            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-[10px] font-medium text-slate-700 outline-none"
                        >
                            <option value="ca">California (CA)</option>
                            <option value="al">Alabama (AL)</option>
                            <option value="ak">Alaska (AK)</option>
                            <option value="az">Arizona (AZ)</option>
                            <option value="co">Colorado (CO)</option>
                            <option value="fl">Florida (FL)</option>
                            <option value="ga">Georgia (GA)</option>
                            <option value="ny">New York (NY)</option>
                            <option value="tx">Texas (TX)</option>
                            <option value="wa">Washington (WA)</option>
                        </select>
                    </div>
                    <DestinationField
                        id="postal_code"
                        label="Postal code"
                        value={formData.postal_code}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label
                        htmlFor="sms_line"
                        className="mb-1.5 block text-[9px] font-extrabold uppercase tracking-wide text-slate-500"
                    >
                        SMS logistics dispatch line
                    </label>
                    <div className="flex w-full gap-2">
                        <select
                            id="country_code"
                            value={formData.country_code}
                            onChange={(e) =>
                                handleChange("country_code", e.target.value)
                            }
                            className="h-10 max-w-16 w-full flex justify-center items-center rounded-xl border border-slate-200 bg-slate-50 text-[10px] font-medium text-slate-700 outline-none"
                        >
                            <option value="+1">+1</option>
                            <option value="+20">+20</option>
                            <option value="+33">+33</option>
                            <option value="+44">+44</option>
                            <option value="+49">+49</option>
                            <option value="+81">+81</option>
                            <option value="+86">+86</option>
                            <option value="+91">+91</option>
                            <option value="+966">+966</option>
                            <option value="+971">+971</option>
                        </select>
                        <input
                            id="sms_line"
                            value={formData.sms_line}
                            onChange={(e) =>
                                handleChange("sms_line", e.target.value)
                            }
                            className={twMerge(
                                "w-full h-10 overflow-hidden rounded-xl border border-slate-200 bg-slate-50",
                                "min-w-0 bg-transparent px-3 text-[10px] font-medium text-slate-700 outline-none",
                            )}
                        />
                    </div>
                    <p className="mt-1.5 text-[9px] leading-4 text-slate-400">
                        Direct courier telemetry updates transmitted via
                        encrypted SMS prior to handoff.
                    </p>
                </div>
            </div>
        </SectionCard>
    );
}

function LogisticsFrequency({ handleInputChange }) {
    const [selectedOption, setSelectedOption] = useState("PRIORITY AIR DROP");

    const handleChange = (value) => {
        setSelectedOption(value);
        if (typeof handleInputChange === "function") {
            handleInputChange("logistics_frequency", value);
        }
    };

    return (
        <SectionCard
            number="03"
            title="LOGISTICS FREQUENCY"
            rightContent={
                <span className="rounded-full bg-blue-50 px-2 py-1 text-blue-600">
                    INSURED CARGO
                </span>
            }
        >
            <div className="space-y-2">
                {LOGISTICS_OPTIONS.map((option) => (
                    <label
                        key={option.title}
                        className={`flex min-h-[62px] cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 ${
                            selectedOption === option.title
                                ? "border-2 border-blue-600 bg-blue-50/40"
                                : "border-slate-200 bg-white"
                        }`}
                    >
                        <input
                            type="radio"
                            name="logistics_frequency"
                            value={option.title}
                            checked={selectedOption === option.title}
                            onChange={(event) =>
                                handleChange(event.target.value)
                            }
                            className="h-4 w-4 shrink-0 accent-blue-600"
                        />
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <h3
                                    className={`text-[9px] font-extrabold leading-4 ${
                                        selectedOption === option.title
                                            ? "text-blue-700"
                                            : "text-slate-800"
                                    }`}
                                >
                                    {option.title}
                                </h3>
                                {option.promo ? (
                                    <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[7px] font-extrabold text-white">
                                        {option.promo}
                                    </span>
                                ) : null}
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[7px] font-bold text-slate-500">
                                    {option.tag}
                                </span>
                            </div>
                            <p className="mt-0.5 text-[8px] leading-[1.45] text-slate-500">
                                {option.description}
                            </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5 pl-1">
                            {option.oldPrice ? (
                                <span className="text-[8px] text-slate-300 line-through">
                                    {option.oldPrice}
                                </span>
                            ) : null}
                            <span
                                className={`text-[9px] font-extrabold ${
                                    selectedOption === option.title
                                        ? "text-blue-600"
                                        : "text-slate-800"
                                }`}
                            >
                                {option.price}
                            </span>
                        </div>
                    </label>
                ))}
            </div>
        </SectionCard>
    );
}

function TrustBadge({ symbol, title, description }) {
    return (
        <div className="flex min-h-[58px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2">
            {symbol}
            <div className="min-w-0">
                <h3 className="text-[7px] font-extrabold leading-[1.35] text-slate-800">
                    {title}
                </h3>
                <p className="mt-0.5 text-[7px] leading-[1.35] text-slate-500">
                    {description}
                </p>
            </div>
        </div>
    );
}

function NumberOnlyInput({
    id,
    placeholder = "enter a number",
    value,
    onChange,
}) {
    const handleChange = (e) => {
        const val = e.target.value;
        if (val === "" || /^\d+$/.test(val)) {
            onChange?.(id, val);
        }
    };

    return (
        <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            id={id}
            value={value ?? ""}
            onChange={handleChange}
            placeholder={placeholder}
            className={`h-9 w-full  rounded-xl border border-slate-200 px-3 text-[10px] font-medium outline-none bg-slate-50 text-slate-700 
                        [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
        />
    );
}

function PaymentStaticField({ id, label, placeholder, value, onChange }) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-1.5 block text-[8px] font-extrabold uppercase tracking-wide text-slate-500"
            >
                {label}
            </label>
            <NumberOnlyInput
                id={id}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
        </div>
    );
}

function PaymentProtocol({ handleInputChange }) {
    const [formData, setFormData] = useState({
        card_number: "",
        expiration: "",
        cvc: "",
        cardholder: "",
    });

    const handleChange = (name, value) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (typeof handleInputChange === "function") {
            handleInputChange(name, value);
        }
    };

    return (
        <>
            <SectionCard
                number="04"
                title="PAYMENT PROTOCOL"
                rightContent={
                    <span className="inline-flex items-center gap-1">
                        <svg
                            width="16"
                            height="20"
                            viewBox="0 0 16 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M6.5 13H9.5L8.925 9.775C9.25833 9.60833 9.52083 9.36667 9.7125 9.05C9.90417 8.73333 10 8.38333 10 8C10 7.45 9.80417 6.97917 9.4125 6.5875C9.02083 6.19583 8.55 6 8 6C7.45 6 6.97917 6.19583 6.5875 6.5875C6.19583 6.97917 6 7.45 6 8C6 8.38333 6.09583 8.73333 6.2875 9.05C6.47917 9.36667 6.74167 9.60833 7.075 9.775L6.5 13V13M8 20C5.68333 19.4167 3.77083 18.0875 2.2625 16.0125C0.754167 13.9375 0 11.6333 0 9.1V3L8 0L16 3V9.1C16 11.6333 15.2458 13.9375 13.7375 16.0125C12.2292 18.0875 10.3167 19.4167 8 20V20M8 17.9C9.73333 17.35 11.1667 16.25 12.3 14.6C13.4333 12.95 14 11.1167 14 9.1V4.375L8 2.125L2 4.375V9.1C2 11.1167 2.56667 12.95 3.7 14.6C4.83333 16.25 6.26667 17.35 8 17.9V17.9M8 10V10V10V10V10V10V10V10V10V10"
                                fill="#2563EB"
                            />
                        </svg>
                        256-BIT QUANTUM LEVEL ENCRYPTION
                    </span>
                }
            >
                <div className="rounded-xl border-2 border-blue-600 p-3">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <span
                                aria-hidden="true"
                                className="flex h-4 w-4 items-center justify-center rounded-full border border-blue-600"
                            >
                                <span className="h-2 w-2 rounded-full bg-blue-600" />
                            </span>
                            <h3 className="text-[9px] font-extrabold text-slate-800">
                                CREDIT CARD
                            </h3>
                        </div>
                        <div className="flex gap-1 text-[7px] font-extrabold text-slate-500">
                            <span className="rounded bg-slate-100 px-1.5 py-1">
                                VISA
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-1">
                                MC
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-1">
                                AMEX
                            </span>
                        </div>
                    </div>

                    <div className="space-y-2.5">
                        <PaymentStaticField
                            id="card_number"
                            label="Card number"
                            placeholder="Main Credit Card Number"
                            value={formData.card_number}
                            onChange={handleChange}
                        />
                        <div className="grid grid-cols-3 gap-2">
                            <PaymentStaticField
                                id="expiration"
                                label="Expiration Date"
                                placeholder="2030/12"
                                value={formData.expiration}
                                onChange={handleChange}
                            />
                            <PaymentStaticField
                                id="cvc"
                                label="CVC / CVV"
                                placeholder="000"
                                value={formData.cvc}
                                onChange={handleChange}
                            />
                        </div>

                        <DestinationField
                            id="cardholder"
                            label="Cardholder entity name"
                            value={formData.cardholder}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mt-2.5 flex items-center gap-2">
                        <span
                            aria-hidden="true"
                            className="flex h-4 w-4 items-center justify-center rounded-md bg-blue-600 text-[10px] font-bold text-white"
                        >
                            ✓
                        </span>
                        <span className="text-[9px] text-slate-500">
                            Billing matches dispatch address automatically
                        </span>
                    </div>
                </div>
            </SectionCard>
            <div className="grid grid-cols-3 gap-2">
                <TrustBadge
                    symbol={
                        <svg
                            width="16"
                            height="20"
                            viewBox="0 0 16 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M6.5 13H9.5L8.925 9.775C9.25833 9.60833 9.52083 9.36667 9.7125 9.05C9.90417 8.73333 10 8.38333 10 8C10 7.45 9.80417 6.97917 9.4125 6.5875C9.02083 6.19583 8.55 6 8 6C7.45 6 6.97917 6.19583 6.5875 6.5875C6.19583 6.97917 6 7.45 6 8C6 8.38333 6.09583 8.73333 6.2875 9.05C6.47917 9.36667 6.74167 9.60833 7.075 9.775L6.5 13V13M8 20C5.68333 19.4167 3.77083 18.0875 2.2625 16.0125C0.754167 13.9375 0 11.6333 0 9.1V3L8 0L16 3V9.1C16 11.6333 15.2458 13.9375 13.7375 16.0125C12.2292 18.0875 10.3167 19.4167 8 20V20M8 17.9C9.73333 17.35 11.1667 16.25 12.3 14.6C13.4333 12.95 14 11.1167 14 9.1V4.375L8 2.125L2 4.375V9.1C2 11.1167 2.56667 12.95 3.7 14.6C4.83333 16.25 6.26667 17.35 8 17.9V17.9M8 10V10V10V10V10V10V10V10V10V10"
                                fill="#2563EB"
                            />
                        </svg>
                    }
                    title="256-BIT QUANTUM SHIELD"
                    description="Military grade data transit"
                />
                <TrustBadge
                    symbol={
                        <svg
                            width="18"
                            height="20"
                            viewBox="0 0 18 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M8 17.425V10.575L2 7.1V13.95V13.95V13.95L8 17.425V17.425M10 17.425L16 13.95V13.95V13.95V7.1L10 10.575V17.425V17.425M8 19.725L1 15.7C0.683333 15.5167 0.4375 15.275 0.2625 14.975C0.0875 14.675 0 14.3417 0 13.975V6.025C0 5.65833 0.0875 5.325 0.2625 5.025C0.4375 4.725 0.683333 4.48333 1 4.3L8 0.275C8.31667 0.0916667 8.65 0 9 0C9.35 0 9.68333 0.0916667 10 0.275L17 4.3C17.3167 4.48333 17.5625 4.725 17.7375 5.025C17.9125 5.325 18 5.65833 18 6.025V13.975C18 14.3417 17.9125 14.675 17.7375 14.975C17.5625 15.275 17.3167 15.5167 17 15.7L10 19.725C9.68333 19.9083 9.35 20 9 20C8.65 20 8.31667 19.9083 8 19.725V19.725M13 6.525L14.925 5.425L9 2V2V2L7.05 3.125L13 6.525V6.525M9 8.85L10.95 7.725L5.025 4.3L3.075 5.425L9 8.85V8.85"
                                fill="#2563EB"
                            />
                        </svg>
                    }
                    title="TAMPER-EVIDENT SEALS"
                    description="Serialized RFID lock cables"
                />
                <TrustBadge
                    symbol={
                        <svg
                            width="22"
                            height="21"
                            viewBox="0 0 22 21"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M7.6 21L5.7 17.8L2.1 17L2.45 13.3L0 10.5L2.45 7.7L2.1 4L5.7 3.2L7.6 0L11 1.45L14.4 0L16.3 3.2L19.9 4L19.55 7.7L22 10.5L19.55 13.3L19.9 17L16.3 17.8L14.4 21L11 19.55L7.6 21V21M8.45 18.45L11 17.35L13.6 18.45L15 16.05L17.75 15.4L17.5 12.6L19.35 10.5L17.5 8.35L17.75 5.55L15 4.95L13.55 2.55L11 3.65L8.4 2.55L7 4.95L4.25 5.55L4.5 8.35L2.65 10.5L4.5 12.6L4.25 15.45L7 16.05L8.45 18.45V18.45M11 10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5M9.95 14.05L15.6 8.4L14.2 6.95L9.95 11.2L7.8 9.1L6.4 10.5L9.95 14.05V14.05"
                                fill="#2563EB"
                            />
                        </svg>
                    }
                    title="ARCHIVAL AUTHENTICITY"
                    description="Certificate with NFC verification"
                />
            </div>
        </>
    );
}

function ContactDossier({ handleDataChange }) {
    const [correctEmail, setCorrectEmail] = useState(false);
    const [email, setEmail] = useState("");
    const lastEmittedRef = useRef(null);

    useEffect(() => {
        if (!correctEmail) return;
        if (email === lastEmittedRef.current) return;

        lastEmittedRef.current = email;
        if (typeof handleDataChange === "function") {
            handleDataChange("email", email);
        }
    }, [correctEmail, email, handleDataChange]);

    return (
        <SectionCard
            number="01"
            title="CONTACT DOSSIER"
            rightContent={
                <span className="text-blue-600">
                    HAVE A VAULT ACCOUNT? LOG IN
                </span>
            }
        >
            <div>
                <label
                    htmlFor="communication-address"
                    className="mb-1.5 block text-[9px] font-extrabold uppercase tracking-wide text-slate-500"
                >
                    Communication address{" "}
                    <span className="text-rose-500">*</span>
                </label>
                <div className="flex h-10 items-center rounded-xl border border-slate-200 bg-slate-50 px-3">
                    <input
                        id="communication-address"
                        type="email"
                        value={email}
                        onChange={(e) => {
                            const value = e.target.value;
                            setEmail(value);
                            checkEmail(setCorrectEmail, value);
                        }}
                        className="min-w-0 flex-1 bg-transparent text-[11px] font-medium text-slate-700 outline-none"
                    />
                    {correctEmail ? (
                        <span
                            aria-label="Verified email"
                            className="flex h-4 w-4 items-center justify-center rounded-full border border-emerald-500 text-[9px] font-bold text-emerald-600"
                        >
                            ✓
                        </span>
                    ) : (
                        <span
                            aria-label="Invalid email"
                            className="flex h-4 w-4 items-center justify-center rounded-full border border-red-500 text-[9px] font-bold text-red-600"
                        >
                            X
                        </span>
                    )}
                </div>
            </div>
            <div className="mt-3 ml-1 flex items-start gap-2">
                <p className="max-w-[430px] text-[10px] leading-[1.5] text-slate-500">
                    {!correctEmail
                        ? "Invalid email or empty field — please enter a correct one."
                        : ""}
                </p>
            </div>
        </SectionCard>
    );
}

function ManifestItem({
    item,
    quantity = 1,
    isediting,
    handleitemquantityincrease,
    handleitemquantitydecrease,
    handleitemdelete,
}) {
    const qty = item.quantity ?? quantity;

    return (
        <article className="flex gap-3 border-b border-slate-200 py-2.5 last:border-b-0">
            <div className="relative h-[68px] w-[64px] shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                <Link to={`/product/${item.id}`}>
                    <img
                        src={item.image}
                        alt={`${item.title} product placeholder`}
                        className="h-full w-full object-cover hover:scale-125 transition-all"
                    />
                </Link>
                {item.code ? (
                    <span className="absolute left-1.5 top-1.5 rounded bg-black/70 px-1 py-0.5 text-[7px] font-bold text-white">
                        {item.code}
                    </span>
                ) : null}
                <span className="absolute bottom-1 right-1 rounded bg-blue-600 px-1.5 py-0.5 text-[7px] font-extrabold text-white">
                    QTY {qty}
                </span>
            </div>

            <div className="flex min-w-0 flex-1 items-start justify-between gap-2 pt-2">
                <div className="min-w-0">
                    <h3 className="text-[9px] font-extrabold leading-[1.35] text-slate-800">
                        {item.title}
                    </h3>
                    <p className="mt-0.5 text-[8px] leading-[1.4] text-slate-400">
                        {item.subtitle}
                    </p>
                    {item.tag && (
                        <span
                            className={`mt-1 inline-flex rounded px-1.5 py-0.5 text-[7px] font-bold ${
                                item.tag.startsWith("DROP")
                                    ? "bg-blue-50 text-blue-600"
                                    : "bg-slate-100 text-slate-500"
                            }`}
                        >
                            {item.tag}
                        </span>
                    )}

                    {isediting && (
                        <div className="mt-1.5 flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() =>
                                    handleitemquantitydecrease(getId(item))
                                }
                                aria-label={`Decrease quantity of ${item.title}`}
                                className="flex h-5 w-5 items-center justify-center rounded border border-slate-200 bg-white text-[10px] font-extrabold text-slate-700 hover:bg-slate-50"
                            >
                                −
                            </button>
                            <span className="min-w-[14px] text-center font-mono text-[9px] font-extrabold text-slate-800">
                                {qty}
                            </span>
                            <button
                                type="button"
                                onClick={() =>
                                    handleitemquantityincrease(getId(item))
                                }
                                aria-label={`Increase quantity of ${item.title}`}
                                className="flex h-5 w-5 items-center justify-center rounded border border-slate-200 bg-white text-[10px] font-extrabold text-slate-700 hover:bg-slate-50"
                            >
                                +
                            </button>
                            <button
                                type="button"
                                onClick={() => handleitemdelete(getId(item))}
                                aria-label={`Remove ${item.title} from cart`}
                                className="ml-1 flex h-5 w-5 items-center justify-center rounded border border-red-200 bg-red-50 text-[10px] font-extrabold text-red-600 hover:bg-red-100"
                            >
                                ×
                            </button>
                        </div>
                    )}
                </div>

                <span className="shrink-0 pt-0.5 font-mono text-[9px] font-extrabold text-slate-800">
                    {formatPrice(getPrice(item) * qty)}
                </span>
            </div>
        </article>
    );
}

function ManifestOrderSummary({
    total = 0,
    cartItems = [],
    setTotal,
    setCartItems,
    handleCompleteOrder,
    appliedCoupon = null,
    passedDiscount = 0,
}) {
    const [isediting, setIsEditing] = useState(false);

    const subtotal = cartItems.reduce(
        (sum, item) => sum + getPrice(item) * getQty(item),
        0,
    );

    const discountAmount = calculateDiscountAmount(
        subtotal,
        appliedCoupon,
        passedDiscount,
    );
    const afterDiscount = Math.max(0, subtotal - discountAmount);

    const itemCount = cartItems.reduce((n, item) => n + getQty(item), 0);
    const isEmpty = cartItems.length === 0;
    const hasFreeShipping = afterDiscount >= FREE_SHIPPING_THRESHOLD;
    const shippingFee = isEmpty || hasFreeShipping ? 0 : SHIPPING_COST;
    const computedFinalTotal = isEmpty ? 0 : afterDiscount + shippingFee;

    useEffect(() => {
        if (typeof setTotal === "function") setTotal(computedFinalTotal);
    }, [computedFinalTotal, setTotal]);

    useEffect(() => {
        const handleChange = () => {
            if (isEmpty) setIsEditing(false);
        };
        handleChange();
    }, [isEmpty]);

    const handleItemQuantityIncrease = (id) => {
        if (typeof setCartItems !== "function") return;
        setCartItems((prev) =>
            prev.map((item) => {
                if (getId(item) !== id) return item;
                const max = item.maxquantity ?? Infinity;
                return {
                    ...item,
                    [getQtyKey(item)]: Math.min(max, getQty(item) + 1),
                };
            }),
        );
    };

    const handleItemQuantityDecrease = (id) => {
        if (typeof setCartItems !== "function") return;

        const item = cartItems.find((it) => getId(it) === id);
        if (!item) return;

        const min = item.minquantity ?? 1;
        const nextQty = getQty(item) - 1;

        if (nextQty < min) {
            handleItemDelete(id);
            return;
        }

        setCartItems((prev) =>
            prev.map((it) =>
                getId(it) === id ? { ...it, [getQtyKey(it)]: nextQty } : it,
            ),
        );
    };

    const handleItemDelete = (id) => {
        if (typeof setCartItems !== "function") return;
        setCartItems((prev) => prev.filter((item) => getId(item) !== id));
    };

    const displayTotal = total > 0 ? total : computedFinalTotal;
    const couponLabel = appliedCoupon?.code || appliedCoupon?.label || "COUPON";

    return (
        <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_2px_5px_rgba(15,23,42,0.07)] md:p-5">
            <header className="mb-1 flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <h2 className="flex items-center gap-2 text-[13px] font-extrabold text-slate-800">
                    <span aria-hidden="true" className="text-blue-600">
                        ▤
                    </span>{" "}
                    MANIFEST // {String(itemCount).padStart(2, "0")}{" "}
                    {itemCount === 1 ? "ITEM" : "ITEMS"}
                </h2>
                <button
                    type="button"
                    disabled={isEmpty}
                    onClick={() => setIsEditing((v) => !v)}
                    className={`text-[8px] font-extrabold ${
                        isEmpty
                            ? "cursor-not-allowed text-slate-300"
                            : "cursor-pointer text-blue-600 hover:underline"
                    }`}
                >
                    {isediting ? "DONE" : "EDIT CART"}
                </button>
            </header>

            <div>
                {isEmpty ? (
                    <p className="py-5 text-center text-[9px] font-bold uppercase tracking-wide text-slate-400">
                        Manifest is empty
                    </p>
                ) : (
                    cartItems.map((item) => (
                        <ManifestItem
                            key={getId(item)}
                            item={item}
                            quantity={getQty(item)}
                            isediting={isediting}
                            handleitemquantityincrease={
                                handleItemQuantityIncrease
                            }
                            handleitemquantitydecrease={
                                handleItemQuantityDecrease
                            }
                            handleitemdelete={handleItemDelete}
                        />
                    ))
                )}
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-3 text-[9px]">
                <div className="flex items-center justify-between gap-3 text-slate-500">
                    <span>Garment Manifest Subtotal</span>
                    <span className="font-mono font-extrabold text-slate-800">
                        {formatPrice(subtotal)}
                    </span>
                </div>

                {discountAmount > 0 && (
                    <div className="flex items-center justify-between gap-3 text-blue-600">
                        <span className="flex items-center gap-1.5 font-bold">
                            Coupon ({couponLabel})
                        </span>
                        <span className="font-mono font-extrabold">
                            -{formatPrice(discountAmount)}
                        </span>
                    </div>
                )}

                <div className="flex items-center justify-between gap-3 text-slate-500">
                    <span className="flex flex-wrap items-center gap-1.5">
                        Priority Airborne Dispatch
                        <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[7px] font-extrabold text-blue-600">
                            OVER ${FREE_SHIPPING_THRESHOLD}
                        </span>
                    </span>
                    <span className="font-mono font-extrabold text-slate-800">
                        {hasFreeShipping ? (
                            <span className="font-extrabold text-emerald-600">
                                ACTIVE
                            </span>
                        ) : (
                            <span className="font-extrabold text-slate-400">
                                {formatPrice(
                                    Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount),
                                )}
                            </span>
                        )}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-slate-500">
                    <span>Shipping Price</span>
                    <span className="font-mono font-extrabold text-slate-800">
                        {hasFreeShipping ? (
                            <span className="font-extrabold text-emerald-600">
                                FREE
                            </span>
                        ) : (
                            <span className="font-extrabold text-slate-400">
                                {formatPrice(SHIPPING_COST)}
                            </span>
                        )}
                    </span>
                </div>
            </div>

            <div className="mt-3 border-t border-slate-200 pt-3">
                <p className="text-[8px] font-extrabold uppercase tracking-wide text-slate-400">
                    Total allocation
                </p>
                <div className="mt-0.5 flex items-end justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-[23px] font-extrabold leading-none tracking-[-0.04em] text-slate-900">
                            {formatPrice(displayTotal)}
                        </span>
                        <span className="text-[7px] font-bold text-slate-400">
                            USD NET
                        </span>
                    </div>
                    <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[7px] font-extrabold uppercase tracking-wide text-emerald-600">
                        ALL TAXES INCLUDED
                    </span>
                </div>
            </div>

            <button
                type="button"
                disabled={isEmpty}
                onClick={handleCompleteOrder}
                className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 text-[9px] font-extrabold tracking-wide text-white shadow-[0_4px_8px_rgba(37,99,235,0.22)] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
            >
                <svg
                    width="12"
                    height="16"
                    viewBox="0 0 12 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M1.5 15.75C1.0875 15.75 0.734375 15.6031 0.440625 15.3094C0.146875 15.0156 0 14.6625 0 14.25V6.75C0 6.3375 0.146875 5.98438 0.440625 5.69063C0.734375 5.39688 1.0875 5.25 1.5 5.25H2.25V3.75C2.25 2.7125 2.61562 1.82812 3.34687 1.09687C4.07812 0.365625 4.9625 0 6 0C7.0375 0 7.92188 0.365625 8.65312 1.09687C9.38437 1.82812 9.75 2.7125 9.75 3.75V5.25H10.5C10.9125 5.25 11.2656 5.39688 11.5594 5.69063C11.8531 5.98438 12 6.3375 12 6.75V14.25C12 14.6625 11.8531 15.0156 11.5594 15.3094C11.2656 15.6031 10.9125 15.75 10.5 15.75H1.5V15.75M1.5 14.25H10.5V14.25V14.25V6.75V6.75V6.75H1.5V6.75V6.75V14.25V14.25V14.25V14.25M6 12C6.4125 12 6.76562 11.8531 7.05937 11.5594C7.35312 11.2656 7.5 10.9125 7.5 10.5C7.5 10.0875 7.35312 9.73438 7.05937 9.44063C6.76562 9.14688 6.4125 9 6 9C5.5875 9 5.23438 9.14688 4.94063 9.44063C4.64688 9.73438 4.5 10.0875 4.5 10.5C4.5 10.9125 4.64688 11.2656 4.94063 11.5594C5.23438 11.8531 5.5875 12 6 12V12M3.75 5.25H8.25V3.75C8.25 3.125 8.03125 2.59375 7.59375 2.15625C7.15625 1.71875 6.625 1.5 6 1.5C5.375 1.5 4.84375 1.71875 4.40625 2.15625C3.96875 2.59375 3.75 3.125 3.75 3.75V5.25V5.25M1.5 14.25V14.25V14.25V6.75V6.75V6.75V6.75V6.75V6.75V14.25V14.25V14.25V14.25V14.25"
                        fill="white"
                    />
                </svg>
                COMPLETE ORDER // PAY {formatPrice(displayTotal)}
                <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M9.13125 6.75H0V5.25H9.13125L4.93125 1.05L6 0L12 6L6 12L4.93125 10.95L9.13125 6.75V6.75"
                        fill="white"
                    />
                </svg>
            </button>

            <p className="mt-2 text-center text-[8px] text-slate-400">
                <span className="text-blue-500">◷</span> Drop reservations are
                locked for{" "}
                <span className="font-extrabold text-slate-700">
                    15 minutes.
                </span>
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <h3 className="flex items-center gap-1.5 text-[8px] font-extrabold uppercase text-slate-800">
                    <span className="text-blue-600">▣</span> NOCTURNAL EXCHANGE
                    PROTOCOL
                </h3>
                <p className="mt-1 text-[8px] leading-[1.55] text-slate-500">
                    Enjoy 30-day effortless trial with prepaid digital return
                    labels included in physical cargo box. Archival pieces must
                    retain intact serialized tamper seals.
                </p>
            </div>
        </aside>
    );
}

// -----------------------------------------------------------------------------
// Main Page Component
// -----------------------------------------------------------------------------
export default function CheckOutPage({ CART = MANIFEST_ITEMS, setBagCart }) {
    const navigate = useNavigate();
    const location = useLocation();

    let savedState = null;
    if (!location.state?.items) {
        try {
            const raw = localStorage.getItem(CHECKOUT_STORAGE_KEY);
            savedState = raw ? JSON.parse(raw) : null;
        } catch {
            savedState = null;
        }
    }

    const incomingState = location.state?.items
        ? location.state
        : savedState || {};

    const initialCartFromBag =
        Array.isArray(incomingState.items) && incomingState.items.length > 0
            ? incomingState.items
            : CART;

    const appliedCoupon = incomingState.appliedCoupon ?? null;
    // الخصم بيتحسب من الكوبون علشان يتحدث لو الكمية اتغيرت
    const passedDiscount = 0;

    const [total, setTotal] = useState(0);
    const [cart, setCart] = useState(initialCartFromBag);
    const [userData, setUserData] = useState(INITIALINPUTDATA);

    const handleDataChange = (fieldName, newValue) => {
        setUserData((prevData) => ({
            ...prevData,
            [fieldName]: {
                ...prevData[fieldName],
                value: newValue,
            },
        }));
    };

    const handleComplete = () => {
        if (isformReady(userData)) {
            const subtotal = cart.reduce(
                (sum, item) => sum + getPrice(item) * getQty(item),
                0,
            );
            const discountAmount = calculateDiscountAmount(
                subtotal,
                appliedCoupon,
                passedDiscount,
            );
            const afterDiscount = Math.max(0, subtotal - discountAmount);
            const hasFreeShipping = afterDiscount >= FREE_SHIPPING_THRESHOLD;
            const shippingPrice = hasFreeShipping ? 0 : SHIPPING_COST;
            const finalTotal = afterDiscount + shippingPrice;

            // نفس الأسماء اللي صفحة Order Confirmation بتقراها
            const field = (name) => userData[name].value ?? "";

            const order = {
                id: `URB-${Date.now().toString().slice(-8)}`,
                createdAt: new Date().toISOString(),
                items: cart,
                subtotal,
                discount: discountAmount,
                tax: 0, // إجمالي صفحة الدفع مفيهوش ضريبة منفصلة
                total: finalTotal,
                customer: { email: field("email") },
                shippingAddress: {
                    firstName: field("first_name"),
                    lastName: field("last_name"),
                    street: field("street_address"),
                    apartment: field("apt_suite"),
                    city: field("metro_city"),
                    state: field("state").toUpperCase(),
                    postalCode: field("postal_code"),
                    country: field("territory").toUpperCase(),
                    phone: `${field("country_code")} ${field("sms_line")}`,
                },
                shipping: {
                    method: field("logistics_frequency"),
                    price: shippingPrice,
                },
                paymentMethod: "card-demo",
                // مهم: بيانات الكارت مش بتتبعت ولا بتتحفظ
            };

            localStorage.removeItem(CHECKOUT_STORAGE_KEY);
            localStorage.removeItem("lastOrderSummary"); // نسخة قديمة كان فيها بيانات الكارت
            setBagCart?.([]); // تفضية السلة بعد الطلب

            navigate("/order-confirmation", { state: { order } });
        } else {
            const getMissingFieldsString = () => {
                return Object.keys(userData)
                    .filter((key) => {
                        const field = userData[key];
                        const isEmpty =
                            field.value === undefined || field.value === "";
                        return !field.optional && isEmpty;
                    })
                    .join("\n");
            };
            alert(
                `please fill all the input fields \n empty fields are :\n${getMissingFieldsString()}`,
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900">
            <TopProgressStepper />
            <main className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1.65fr)_minmax(340px,1fr)] items-start gap-8 px-5 pb-10 pt-10 md:px-12 md:pt-16 max-md:grid-cols-1">
                <div className="min-w-0 space-y-4">
                    <ContactDossier handleDataChange={handleDataChange} />
                    <DispatchDestination handleInputChange={handleDataChange} />
                    <LogisticsFrequency handleInputChange={handleDataChange} />
                    <PaymentProtocol handleInputChange={handleDataChange} />
                </div>
                <ManifestOrderSummary
                    total={total}
                    setCartItems={setCart}
                    cartItems={cart}
                    setTotal={setTotal}
                    handleCompleteOrder={handleComplete}
                    appliedCoupon={appliedCoupon}
                    passedDiscount={passedDiscount}
                />
            </main>
        </div>
    );
}

function checkEmail(setCorrectEmail, email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    setCorrectEmail(emailRegex.test(email));
}

function isformReady(userData) {
    return Object.values(userData).every((field) => {
        const isEmpty = field.value === undefined || field.value === "";
        if (field.optional) return true;
        return !isEmpty;
    });
}