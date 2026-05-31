import Razorpay from "razorpay";

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  throw new Error("Missing Razorpay environment variables");
}

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export const PLANS = {
  free: {
    name: "Free",
    razorpayPlanId: "",
    price: 0,
    features: ["1 workspace", "3 projects", "Basic features"],
  },
  pro: {
    name: "Pro",
    razorpayPlanId: process.env.RAZORPAY_PRO_PLAN_ID || "",
    price: 999, // in INR paise
    features: ["Unlimited workspaces", "Unlimited projects", "Priority support", "Advanced features"],
  },
  enterprise: {
    name: "Enterprise",
    razorpayPlanId: process.env.RAZORPAY_ENTERPRISE_PLAN_ID || "",
    price: 2999,
    features: ["Everything in Pro", "Custom integrations", "Dedicated support", "SLA guarantee"],
  },
} as const;

export type PlanKey = keyof typeof PLANS;

export async function createSubscription(customerId: string, planId: string) {
  return razorpay.subscriptions.create({
    plan_id: planId,
    customer_id: customerId,
    total_count: 12, // 12 months
  });
}

export async function cancelSubscription(subscriptionId: string) {
  return razorpay.subscriptions.cancel(subscriptionId);
}

export async function fetchSubscription(subscriptionId: string) {
  return razorpay.subscriptions.fetch(subscriptionId);
}

export async function createCustomer(email: string, name: string) {
  return razorpay.customers.create({
    email,
    name,
  });
}
