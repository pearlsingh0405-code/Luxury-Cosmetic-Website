"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { StepShell } from "@/components/checkout/StepShell";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Radio } from "@/components/ui/Radio";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/Misc";
import { useCart } from "@/lib/cart-store";
import { useCurrency } from "@/lib/currency";
import { useAuth } from "@/lib/auth-store";
import { useToast } from "@/lib/toast";
import { track } from "@/lib/analytics";
import { findVariantById } from "@/lib/data/products";
import { saveOrder, generateOrderNumber } from "@/lib/orders";
import { isCodEligible, SHIPPING_METHODS, TAX_RATE, COD_TOKEN_AMOUNT_INR_MINOR } from "@/lib/checkout-rules";
import type { Address, CurrencyCode, Order } from "@/lib/types";

const INDIAN_STATES = ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal", "Telangana", "Gujarat", "Uttar Pradesh", "Rajasthan", "Punjab"];

type PaymentMethod = "upi" | "card" | "netbanking" | "wallet" | "cod";

export function CheckoutFlow() {
  const router = useRouter();
  const cart = useCart();
  const { currency, format } = useCurrency();
  const { identifier } = useAuth();
  const { push } = useToast();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [maxCompleted, setMaxCompleted] = useState(0);

  const isEmailIdentifier = identifier?.includes("@");
  const [email, setEmail] = useState(isEmailIdentifier ? identifier ?? "" : "");
  const [phone, setPhone] = useState(!isEmailIdentifier ? identifier ?? "" : "");

  const [address, setAddress] = useState<Omit<Address, "id">>({
    name: "",
    phone: "",
    line1: "",
    line2: "",
    landmark: "",
    city: "",
    state: INDIAN_STATES[0],
    pincode: "",
    country: "India",
  });
  const [shippingMethod, setShippingMethod] = useState<(typeof SHIPPING_METHODS)[number]["id"]>("standard");
  const [deliveryErrors, setDeliveryErrors] = useState<Record<string, string>>({});

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [processing, setProcessing] = useState<"idle" | "authenticating" | "cod_otp" | "failed">("idle");
  const [codOtp, setCodOtp] = useState("");
  const [codOtpSent, setCodOtpSent] = useState(false);
  const [codOtpVerified, setCodOtpVerified] = useState(false);
  const [orderError, setOrderError] = useState<string | undefined>();
  const idempotencyKey = useRef(crypto.randomUUID());

  const shippingPrice = SHIPPING_METHODS.find((m) => m.id === shippingMethod)!.price;
  const tax = Math.round((cart.subtotal.amount - cart.discountTotal.amount) * TAX_RATE);
  const grandTotal = cart.subtotal.amount - cart.discountTotal.amount + tax + shippingPrice;
  const codCheck = useMemo(() => isCodEligible(address.pincode, grandTotal), [address.pincode, grandTotal]);

  function completeStep(n: 1 | 2 | 3) {
    setMaxCompleted((m) => Math.max(m, n));
    setStep((n + 1) as 1 | 2 | 3);
  }

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email && !phone) return;
    track("add_shipping_info", { shipping_tier: "n/a", value: cart.subtotal.amount });
    completeStep(1);
  }

  function validateDelivery() {
    const errors: Record<string, string> = {};
    if (!address.name.trim()) errors.name = "Enter the recipient's full name.";
    if (!/^\d{10}$/.test(address.phone)) errors.phone = "Enter a valid 10-digit phone number.";
    if (!address.line1.trim()) errors.line1 = "Enter the house/flat and street.";
    if (!/^\d{6}$/.test(address.pincode)) errors.pincode = "Enter a valid 6-digit pincode.";
    if (!address.city.trim()) errors.city = "Enter a city.";
    setDeliveryErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleDeliverySubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateDelivery()) return;
    track("add_shipping_info", { shipping_tier: shippingMethod, value: cart.subtotal.amount });
    completeStep(2);
  }

  async function sendCodOtp() {
    setCodOtpSent(true);
    push(`Verification code sent to ${address.phone}`);
  }

  function verifyCodOtpDemo() {
    // Demo: any 6-digit code verifies, mirroring the mocked OTP provider
    // used for sign-in (see lib/server/otp-store.ts) without a second
    // round-trip to the same endpoint for a different identifier shape.
    if (codOtp.length === 6) {
      setCodOtpVerified(true);
      setProcessing("idle");
    }
  }

  async function placeOrder() {
    setOrderError(undefined);

    if (paymentMethod === "cod") {
      if (!codCheck.eligible) {
        setOrderError(codCheck.reason);
        return;
      }
      if (!codOtpVerified) {
        setProcessing("cod_otp");
        if (!codOtpSent) await sendCodOtp();
        return;
      }
    } else {
      setProcessing("authenticating");
      await new Promise((r) => setTimeout(r, 1400));
    }

    setProcessing("authenticating");
    track("add_payment_info", { payment_type: paymentMethod, value: grandTotal });

    const orderLines = cart.lines
      .map((line) => {
        const found = findVariantById(line.variantId);
        if (!found) return null;
        return {
          ...line,
          title: found.product.title,
          variantTitle: found.variant.title,
          unitPrice: found.variant.price,
          image: found.product.slug,
        };
      })
      .filter(Boolean) as Order["lines"];

    const order: Order = {
      id: idempotencyKey.current,
      orderNumber: generateOrderNumber(),
      email: email || "",
      phone: phone || address.phone,
      lines: orderLines,
      shippingAddress: { ...address, id: "addr_shipping" },
      billingAddress: { ...address, id: "addr_billing" },
      shippingMethod,
      subtotal: cart.subtotal,
      discountTotal: cart.discountTotal,
      shippingTotal: { amount: shippingPrice, currency: cart.subtotal.currency },
      taxTotal: { amount: tax, currency: cart.subtotal.currency },
      grandTotal: { amount: grandTotal, currency: cart.subtotal.currency },
      paymentMethod,
      paymentStatus: paymentMethod === "cod" ? "partial" : "paid",
      codAdvancePaid: paymentMethod === "cod" ? { amount: COD_TOKEN_AMOUNT_INR_MINOR, currency: cart.subtotal.currency } : undefined,
      status: "confirmed",
      placedAt: new Date().toISOString(),
      giftOptions: cart.giftOptions,
      currency: currency as CurrencyCode,
    };

    await new Promise((r) => setTimeout(r, 900));
    saveOrder(order);
    track("purchase", {
      transaction_id: order.id,
      value: grandTotal,
      tax,
      shipping: shippingPrice,
      coupon: cart.promo?.code,
      items: order.lines.map((l) => l.variantId),
      payment_type: paymentMethod,
      new_vs_returning: "new",
    });

    cart.lines.forEach((l) => cart.removeLine(l.id));
    router.push(`/checkout/confirmation/${order.id}`);
  }

  return (
    <div className="container-page grid gap-10 py-8 lg:grid-cols-[1fr_24rem] lg:py-12">
      <div className="order-2 lg:order-1">
        <StepShell
          number={1}
          title="Contact"
          status={maxCompleted >= 1 ? "complete" : step === 1 ? "active" : "upcoming"}
          summary={
            <p>
              {email || phone} {identifier && "· Signed in"}
            </p>
          }
          onEdit={() => setStep(1)}
        >
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <p className="text-body-xs text-ink-muted">Signed in as {identifier}. Confirm where we should send order updates.</p>
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            <Input label="Phone (for delivery updates)" type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="98765 43210" />
            <Button type="submit" size="lg">
              Continue to delivery
            </Button>
          </form>
        </StepShell>

        <StepShell
          number={2}
          title="Delivery"
          status={maxCompleted >= 2 ? "complete" : step === 2 ? "active" : "upcoming"}
          summary={
            <p>
              {address.name} · {address.line1}, {address.city} {address.pincode} · {SHIPPING_METHODS.find((m) => m.id === shippingMethod)?.label}
            </p>
          }
          onEdit={() => setStep(2)}
        >
          <form onSubmit={handleDeliverySubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Full name" value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} error={deliveryErrors.name} />
              <Input label="Phone" type="tel" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} error={deliveryErrors.phone} />
            </div>
            <Input label="Pincode" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })} error={deliveryErrors.pincode} />
            <Input label="House/Flat, Building" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} error={deliveryErrors.line1} />
            <Input label="Street/Area (optional)" value={address.line2 ?? ""} onChange={(e) => setAddress({ ...address, line2: e.target.value })} />
            <Input label="Landmark (optional)" value={address.landmark ?? ""} onChange={(e) => setAddress({ ...address, landmark: e.target.value })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} error={deliveryErrors.city} />
              <Select label="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })}>
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Shipping method</p>
              <div className="mt-2.5 space-y-2.5">
                {SHIPPING_METHODS.map((m) => (
                  <label key={m.id} className="flex cursor-pointer items-center justify-between rounded-md border border-line p-3.5">
                    <Radio label={m.label} description={m.eta} name="shipping" checked={shippingMethod === m.id} onChange={() => setShippingMethod(m.id)} />
                    <span className="text-body-sm text-ink">{m.price === 0 ? "Free" : format({ amount: m.price, currency: cart.subtotal.currency })}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" size="lg">
              Continue to payment
            </Button>
          </form>
        </StepShell>

        <StepShell number={3} title="Payment" status={step === 3 ? "active" : "upcoming"}>
          <div className="space-y-5">
            <div className="rounded-md border border-line-subtle p-4">
              <p className="mb-3 text-body-xs text-ink-muted">Express checkout</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setPaymentMethod("upi")} className="flex-1 rounded-md border border-line px-4 py-3 text-body-sm font-medium text-ink hover:border-ink">
                  UPI intent
                </button>
                <button type="button" onClick={() => setPaymentMethod("upi")} className="flex-1 rounded-md border border-line px-4 py-3 text-body-sm font-medium text-ink hover:border-ink">
                  Google Pay
                </button>
              </div>
              <p className="mt-3 flex items-center gap-2 text-body-xs text-ink-muted">
                <span className="h-px flex-1 bg-line-subtle" /> or continue below <span className="h-px flex-1 bg-line-subtle" />
              </p>
            </div>

            <div className="space-y-2.5" role="radiogroup" aria-label="Payment method">
              {(
                [
                  { id: "upi", label: "UPI", description: "Pay via any UPI app" },
                  { id: "card", label: "Credit or debit card", description: "Visa, Mastercard, RuPay, Amex" },
                  { id: "netbanking", label: "Net banking", description: undefined },
                  { id: "wallet", label: "Wallet", description: undefined },
                  { id: "cod", label: "Cash on delivery", description: `₹${COD_TOKEN_AMOUNT_INR_MINOR / 100} paid online now, remainder on delivery` },
                ] as const
              ).map((m) => (
                <label key={m.id} className="flex cursor-pointer items-center gap-3 rounded-md border border-line p-3.5">
                  <Radio label={m.label} description={m.description} name="payment" checked={paymentMethod === m.id} onChange={() => setPaymentMethod(m.id)} />
                </label>
              ))}
            </div>

            {paymentMethod === "cod" && !codCheck.eligible && address.pincode.length === 6 && <AlertBanner tone="caution">{codCheck.reason}</AlertBanner>}

            {paymentMethod === "card" && (
              <div className="grid gap-4 rounded-md border border-line-subtle p-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Input label="Card number" placeholder="4242 4242 4242 4242" inputMode="numeric" />
                </div>
                <Input label="Expiry" placeholder="MM/YY" />
                <Input label="CVV" placeholder="123" inputMode="numeric" />
                <p className="text-body-xs text-ink-muted sm:col-span-2">Card fields are handled by our payment processor&apos;s hosted iframe — card numbers never touch our servers.</p>
              </div>
            )}

            {processing === "cod_otp" && (
              <div className="rounded-md border border-line-subtle p-4">
                <p className="text-body-sm text-ink">Verify your delivery phone number to confirm this COD order.</p>
                <p className="mt-1 text-body-xs text-ink-muted">Code sent to {address.phone || phone}.</p>
                <div className="mt-3 flex items-end gap-2">
                  <Input label="6-digit code" hideLabel value={codOtp} onChange={(e) => setCodOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="123456" />
                  <Button type="button" onClick={verifyCodOtpDemo} disabled={codOtp.length !== 6}>
                    Verify
                  </Button>
                </div>
              </div>
            )}

            {orderError && <AlertBanner tone="critical">{orderError}</AlertBanner>}

            <Button
              type="button"
              size="lg"
              fullWidth
              loading={processing === "authenticating"}
              disabled={processing === "authenticating" || cart.lineIssues.length > 0}
              onClick={placeOrder}
            >
              {processing === "authenticating" ? "Processing…" : `Pay ${format({ amount: grandTotal, currency: cart.subtotal.currency })}`}
            </Button>
            <p className="flex items-center justify-center gap-1.5 text-body-xs text-ink-muted">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> PCI-DSS compliant payment processing
            </p>
          </div>
        </StepShell>
      </div>

      <div className="order-1 lg:order-2">
        <OrderSummary shipping={shippingPrice} tax={tax} grandTotal={grandTotal} />
      </div>
    </div>
  );
}
