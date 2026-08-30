import { TrackOrderForm } from "@/components/misc/TrackOrderForm";

export default async function TrackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="container-page max-w-md py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Track your order</h1>
      <p className="mt-2 text-body-md text-ink-muted">Enter your order number and the email or phone used at checkout.</p>
      <TrackOrderForm initialOrderNumber={id !== "start" ? id : ""} />
    </div>
  );
}
