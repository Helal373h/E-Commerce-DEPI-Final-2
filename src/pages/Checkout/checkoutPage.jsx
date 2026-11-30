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
