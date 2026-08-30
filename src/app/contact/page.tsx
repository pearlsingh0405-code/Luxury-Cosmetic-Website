import type { Metadata } from "next";
import { ContactForm } from "@/components/misc/ContactForm";
import { brand } from "@/lib/data/site-settings";

export const metadata: Metadata = { title: "Contact us", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <div className="container-page max-w-xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Contact us</h1>
      <p className="mt-2 text-body-md text-ink-muted">We reply within a business day.</p>

      <dl className="mt-6 space-y-1.5 text-body-sm text-ink-muted">
        <div>
          <dt className="inline text-ink">Customer care: </dt>
          <dd className="inline">
            <a href={`mailto:${brand.supportEmail}`} className="underline">
              {brand.supportEmail}
            </a>{" "}
            · {brand.supportPhone}
          </dd>
        </div>
        <div>
          <dt className="inline text-ink">Grievance officer: </dt>
          <dd className="inline">
            {brand.grievanceOfficer.name} ({brand.grievanceOfficer.designation}) ·{" "}
            <a href={`mailto:${brand.grievanceOfficer.email}`} className="underline">
              {brand.grievanceOfficer.email}
            </a>{" "}
            · {brand.grievanceOfficer.phone}
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-body-xs">
        Acknowledgement within {brand.grievanceOfficer.ackSlaHours} hours, resolution within {brand.grievanceOfficer.resolutionSlaDays} days, per the Consumer
        Protection (E-Commerce) Rules, 2020.
      </p>

      <div className="mt-8">
        <ContactForm />
      </div>
    </div>
  );
}
