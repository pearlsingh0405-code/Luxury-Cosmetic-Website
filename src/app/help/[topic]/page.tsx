import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Misc";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { helpTopics } from "@/lib/data/navigation";
import { COD_CEILING_INR_MINOR, COD_TOKEN_AMOUNT_INR_MINOR } from "@/lib/checkout-rules";

const CONTENT: Record<string, { question: string; answer: string }[]> = {
  shipping: [
    { question: "How long does delivery take?", answer: "Standard shipping is 2–4 business days across India; Express is next business day in serviceable pincodes. You'll see exact estimates at checkout once you enter your pincode." },
    { question: "Is shipping free?", answer: "Yes, on orders over ₹3,500. Below that, standard shipping is a flat rate shown at checkout." },
    { question: "Do you ship internationally?", answer: "Not yet — we currently ship within India only, with international shipping planned for a later phase." },
  ],
  returns: [
    { question: "What's your return window?", answer: "30 days from delivery, no questions asked, on unused and lightly-used products." },
    { question: "How do I start a return?", answer: "From your account, open the order and select \"Start a return\" — you'll get a reason list, and a return label or reverse-pickup slot within 24 hours." },
    { question: "Wrong shade — do I have to pay return shipping?", answer: "No. Shade-related returns are covered by our shade-match guarantee: free exchange, no restocking fee." },
  ],
  payments: [
    { question: "What payment methods do you accept?", answer: "UPI, all major credit and debit cards, net banking, wallets, and cash on delivery." },
    { question: "How does cash on delivery work?", answer: `A ₹${COD_TOKEN_AMOUNT_INR_MINOR / 100} token amount is charged online to confirm the order — this cuts down failed deliveries — with the remainder paid on arrival. COD is available up to ₹${COD_CEILING_INR_MINOR / 100} order value, and we'll verify your delivery phone by OTP before the order confirms.` },
    { question: "Is it safe to save my card?", answer: "Yes — we never store your card number. Saved cards are tokens issued by our payment processor, shown as brand + last 4 digits, and deletable anytime from your account." },
  ],
  "product-faqs": [
    { question: "How do I know which products are right for my skin?", answer: "Every product page lists who it suits and who should avoid it under \"Suits / avoid if\". Our shade and skin quiz (arriving soon) will personalise this further." },
    { question: "Are your products cruelty-free?", answer: "Yes, across the entire range and every market we sell into — see our ingredient policy for the full commitment." },
    { question: "Can I use everything together?", answer: "The four-step routine is formulated to be used together, in order. Product pages flag any specific interactions to be aware of under \"Avoid if\"." },
  ],
  account: [
    { question: "Do I need an account to order?", answer: "Yes — we require a quick one-time-code sign-in (email or phone, no password) before checkout, so your order, invoice, and support history are always in one place." },
    { question: "How do I delete my account?", answer: "From Profile → Your data → Delete account. We'll confirm by email once any legally-required transaction records fall outside their retention window." },
  ],
};

export async function generateStaticParams() {
  return helpTopics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic } = await params;
  const meta = helpTopics.find((t) => t.slug === topic);
  if (!meta) return {};
  return { title: meta.title, alternates: { canonical: `/help/${topic}` } };
}

export default async function HelpTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const meta = helpTopics.find((t) => t.slug === topic);
  const items = CONTENT[topic];
  if (!meta || !items) notFound();

  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Help", href: "/help" }, { label: meta.title }]} />
      <h1 className="mt-4 text-display-lg text-ink">{meta.title}</h1>
      <div className="mt-8">
        <Accordion>
          {items.map((item, i) => (
            <AccordionItem key={i} title={item.question} defaultOpen={i === 0}>
              <p>{item.answer}</p>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
