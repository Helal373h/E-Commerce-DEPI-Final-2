import SectionCard from "./SectionCard";

function PaymentOption({ title, detail, badge, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
        selected
          ? "border-blue-600 bg-blue-50/50"
          : "border-slate-200 bg-white hover:border-blue-300"
      }`}
    >
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
          selected ? "border-blue-600" : "border-slate-300"
        }`}
      >
        {selected && <span className="h-2 w-2 rounded-full bg-blue-600" />}
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-extrabold text-slate-800">{title}</p>
        <p className="mt-1 text-[9px] text-slate-500">{detail}</p>
      </div>

      <span className="shrink-0 rounded bg-slate-100 px-2 py-1 text-[8px] font-bold text-blue-600">
        {badge}
      </span>
    </button>
  );
}

export default function PaymentProtocol({ paymentMethod, onPaymentChange }) {
  const options = [
    {
      id: "card-demo",
      title: "CREDIT / DEBIT CARD",
      detail: "Demo selection only. No card details are collected.",
      badge: "DEMO",
    },
    {
      id: "installments",
      title: "AFTERPAY // KLARNA SPLIT",
      detail: "Payment installments (demo only).",
      badge: "0% APR",
    },
    {
      id: "crypto",
      title: "WEB3 VAULT PAY (USDC / ETH / BTC)",
      detail: "Crypto wallet payment (not connected).",
      badge: "ON-CHAIN",
    },
    {
      id: "concierge",
      title: "VAULT CONCIERGE SETTLEMENT",
      detail: "Manual settlement (demo selection only).",
      badge: "CONCIERGE",
    },
  ];

  return (
    <SectionCard
      number="04"
      title="PAYMENT PROTOCOL"
      aside={<span className="text-emerald-600">DEMO CHECKOUT</span>}
    >
      <div className="space-y-2">
        {options.map((option) => (
          <PaymentOption
            key={option.id}
            {...option}
            selected={paymentMethod === option.id}
            onClick={() => onPaymentChange(option.id)}
          />
        ))}
      </div>

      <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[9px] leading-relaxed text-amber-800">
        This is a demonstration checkout. No real payment will be processed, and
        no bank card or wallet information is required.
      </p>
    </SectionCard>
  );
}
