import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Your results", robots: { index: false } };

export default function QuizResultsPage() {
  redirect("/quiz");
}
