import { AccountNav } from "@/components/account/AccountNav";

export default function AccountDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page py-8 sm:py-12">
      <h1 className="text-display-lg text-ink print:hidden">Your account</h1>
      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:gap-12">
        <AccountNav />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
