import SectionCard, { Field, SelectField } from "./SectionCard";

export default function DispatchDestination({
  shippingAddress,
  onAddressChange,
}) {
  return (
    <SectionCard
      number="02"
      title="DISPATCH DESTINATION"
      aside="GLOBAL TACTICAL CARGO"
    >
      <div className="space-y-3">
        <SelectField
          label="TERRITORY / HUB"
          name="country"
          value={shippingAddress.country}
          options={["United States"]}
          editable
          onChange={onAddressChange}
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <Field
            label="FIRST NAME"
            name="firstName"
            value={shippingAddress.firstName}
            onChange={onAddressChange}
            editable
            required
            placeholder="First name"
          />

          <Field
            label="LAST NAME"
            name="lastName"
            value={shippingAddress.lastName}
            onChange={onAddressChange}
            editable
            required
            placeholder="Last name"
          />
        </div>

        <Field
          label="STREET ADDRESS / RESIDENCE"
          name="street"
          value={shippingAddress.street}
          onChange={onAddressChange}
          editable
          required
          placeholder="Street address"
        />

        <Field
          label="APT / SUITE / SECURITY GATE CODE (OPTIONAL)"
          name="apartment"
          value={shippingAddress.apartment}
          onChange={onAddressChange}
          editable
          placeholder="Apartment, suite, etc."
        />

        <div className="grid grid-cols-[1.2fr_1.1fr_1fr] gap-3 max-md:grid-cols-1">
          <Field
            label="METRO / CITY"
            name="city"
            value={shippingAddress.city}
            onChange={onAddressChange}
            editable
            required
            placeholder="City"
          />

          <Field
            label="STATE / PROVINCE"
            name="state"
            value={shippingAddress.state}
            onChange={onAddressChange}
            editable
            required
            placeholder="State"
          />

          <Field
            label="POSTAL CODE"
            name="postalCode"
            value={shippingAddress.postalCode}
            onChange={onAddressChange}
            editable
            required
            placeholder="Postal code"
          />
        </div>

        <Field
          label="SMS LOGISTICS DISPATCH LINE"
          name="phone"
          type="tel"
          value={shippingAddress.phone}
          onChange={onAddressChange}
          editable
          required
          placeholder="Phone number"
        />

        <p className="text-[8px] text-slate-400">
          Delivery updates will be sent to your registered phone number.
        </p>
      </div>
    </SectionCard>
  );
}
