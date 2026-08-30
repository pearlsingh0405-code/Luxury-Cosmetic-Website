import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-md border border-line-subtle p-6">
      <Sparkles className="h-5 w-5 text-accent-clay" aria-hidden />
      <div>
        <p className="text-body-md font-medium text-ink">{title}</p>
        <p className="mt-1 max-w-md text-body-sm text-ink-muted">{description}</p>
      </div>
      <Button href="/shop" variant="secondary" size="sm">
        Shop the routine
      </Button>
    </div>
  );
}
