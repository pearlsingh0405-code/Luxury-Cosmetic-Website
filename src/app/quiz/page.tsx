import type { Metadata } from "next";
import { ComingSoon } from "@/components/account/ComingSoon";

export const metadata: Metadata = { title: "Skin & shade finder", alternates: { canonical: "/quiz" } };

export default function QuizPage() {
  return (
    <div className="container-page max-w-xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Find your routine</h1>
      <p className="mt-3 text-body-md text-ink-muted">
        A short quiz recommending a regimen from your skin type, concerns, and current routine — Phase 2 (Section 2.3, FR outputs feed
        /quiz/results). Until then, our four products already form one considered routine — see below.
      </p>
      <div className="mt-6">
        <ComingSoon title="Skin & shade finder — arriving in Phase 2" description="Answer a few questions and get a personalised regimen recommendation, output at /quiz/results." />
      </div>
    </div>
  );
}
