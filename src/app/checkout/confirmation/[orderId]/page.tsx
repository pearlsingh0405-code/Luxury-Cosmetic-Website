import type { Metadata } from "next";
import { ConfirmationContent } from "@/components/checkout/ConfirmationContent";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };

export default async function ConfirmationPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <ConfirmationContent orderId={orderId} />;
}
