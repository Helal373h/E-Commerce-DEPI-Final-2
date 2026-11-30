import SectionCard, { Field } from "./SectionCard";

export default function ContactDossier({ customer, onCustomerChange }) {
  return (
    <SectionCard
      number="01"
      title="CONTACT DOSSIER"
      aside={
        <span className="text-blue-600">HAVE A VAULT ACCOUNT? LOG IN</span>
      }
    >
      <Field
        label="COMMUNICATION ADDRESS"
        name="email"
        type="email"
        value={customer.email}
        onChange={onCustomerChange}
        editable
        required
        placeholder="Enter your email address"
      />

      <label className="mt-3 flex items-start gap-2 text-[10px] leading-relaxed text-slate-500">
        <input
          type="checkbox"
          defaultChecked
          className="mt-0.5 h-4 w-4 accent-blue-600"
        />

        <span>
          Receive order updates, exclusive offers, and product announcements by
          email.
        </span>
      </label>
    </SectionCard>
  );
}
