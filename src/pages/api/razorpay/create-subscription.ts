import type { APIRoute } from "astro";
import { razorpay } from "../../../lib/razorpay";

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json();
  const { customerId, planId } = body;

  if (!customerId || !planId) {
    return new Response(JSON.stringify({ error: "Missing customerId or planId" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const subscription = await razorpay.subscriptions.create({
      plan_id: planId,
      customer_id: customerId,
      total_count: 12,
    });

    return new Response(JSON.stringify(subscription), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to create subscription" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
