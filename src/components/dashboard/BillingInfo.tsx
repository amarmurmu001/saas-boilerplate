import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAuth } from "../../lib/auth-context";

export default function BillingInfo() {
  const { clerkId } = useAuth();

  const user = useQuery(
    api.users.getUserByClerkId,
    clerkId ? { clerkId } : "skip"
  );

  const subscription = useQuery(
    api.subscriptions.getSubscriptionByUser,
    user ? { userId: user._id } : "skip"
  );

  const invoices = useQuery(
    api.invoices.getInvoicesByUser,
    user ? { userId: user._id } : "skip"
  );

  const planName = subscription?.status === "active" ? "Pro" : "Free";
  const renewalDate = subscription?.currentPeriodEnd
    ? new Date(subscription.currentPeriodEnd).toLocaleDateString()
    : null;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
        <h2 className="text-lg font-semibold text-white">Current Plan</h2>
        <div className="mt-4 flex items-center gap-4">
          <span className="rounded-full bg-gray-800 px-3 py-1 text-sm text-gray-300">
            {planName} Plan
          </span>
          {subscription?.status === "active" && (
            <span className="text-sm text-gray-400">
              Renews {renewalDate}
            </span>
          )}
          {planName === "Free" && (
            <a href="#plans" className="text-sm text-blue-500 hover:text-blue-400">
              Upgrade plan
            </a>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
        <h2 className="text-lg font-semibold text-white">Payment History</h2>
        {invoices === undefined ? (
          <div className="mt-4 space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse h-10 rounded bg-gray-800"></div>
            ))}
          </div>
        ) : invoices.length === 0 ? (
          <p className="mt-4 text-sm text-gray-400">No payment history yet.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {invoices.map((invoice) => (
              <div
                key={invoice._id}
                className="flex items-center justify-between rounded-lg border border-gray-800 p-3"
              >
                <div>
                  <p className="text-sm text-white">
                    {(invoice.amount / 100).toLocaleString("en-IN", {
                      style: "currency",
                      currency: invoice.currency.toUpperCase(),
                    })}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(invoice.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2 py-1 text-xs ${
                    invoice.status === "paid"
                      ? "bg-green-900/50 text-green-400"
                      : "bg-red-900/50 text-red-400"
                  }`}
                >
                  {invoice.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
