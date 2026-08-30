import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shipping policy", alternates: { canonical: "/legal/shipping" } };

export default function ShippingPolicyPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Shipping policy</h1>
      <div className="mt-6 space-y-6 text-body-md text-ink-muted">
        <p>We currently ship within India only. Rates and timelines:</p>
        <table className="w-full border-collapse text-body-sm">
          <thead>
            <tr className="border-b border-line-subtle text-left text-ink">
              <th className="py-2">Method</th>
              <th className="py-2">Timeline</th>
              <th className="py-2">Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line-subtle">
              <td className="py-2">Standard</td>
              <td className="py-2">2–4 business days</td>
              <td className="py-2">Free over ₹3,500, otherwise ₹99</td>
            </tr>
            <tr>
              <td className="py-2">Express</td>
              <td className="py-2">Next business day, select pincodes</td>
              <td className="py-2">₹199</td>
            </tr>
          </tbody>
        </table>
        <p>
          Orders placed before 2pm IST ship the same business day. You&apos;ll receive tracking by email and SMS/WhatsApp (if
          opted in) as soon as your order leaves our facility, and can check status anytime under Account → Orders.
        </p>
        <p>Not every pincode is serviceable for every payment method — cash on delivery eligibility is shown at checkout once you enter your pincode.</p>
      </div>
    </div>
  );
}
