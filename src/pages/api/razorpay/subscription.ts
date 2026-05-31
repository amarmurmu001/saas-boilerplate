import type { APIRoute } from "astro";
import { razorpay } from "../../../lib/razorpay";

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json();
  const { subscriptionId } = body;

  if (!subscriptionId) {
    return new Response(JSON.stringify({ error: "Missing subscriptionId" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const subscription = await razorpay.subscriptions.fetch(subscriptionId);
    return new Response(JSON.stringify(subscription), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch subscription" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
