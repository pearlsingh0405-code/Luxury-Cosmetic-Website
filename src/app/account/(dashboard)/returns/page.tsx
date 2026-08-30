import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Misc";

export default function ReturnsPage() {
  return (
    <div>
      <EmptyState title="No return requests" description="Start a return from any delivered order." action={<Button href="/account/orders">View orders</Button>} />
    </div>
  );
}
