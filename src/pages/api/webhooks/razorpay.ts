import type { APIRoute } from "astro";
import crypto from "crypto";

const WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET;

export const POST: APIRoute = async ({ request }) => {
  const body = await request.text();
  const signature = request.headers.get("x-razorpay-signature");

  if (!signature || !WEBHOOK_SECRET) {
    return new Response(JSON.stringify({ error: "Invalid signature" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const expectedSignature = crypto
    .createHmac("sha256", WEBHOOK_SECRET)
    .update(body)
    .digest("hex");

  if (signature !== expectedSignature) {
    return new Response(JSON.stringify({ error: "Signature mismatch" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const event = JSON.parse(body);

  switch (event.event) {
    case "subscription.activated":
      console.log("Subscription activated:", event.payload.subscription.entity);
      break;
    case "subscription.cancelled":
      console.log("Subscription cancelled:", event.payload.subscription.entity);
      break;
    case "subscription.charged":
      console.log("Subscription charged:", event.payload.payment.entity);
      break;
    case "subscription.completed":
      console.log("Subscription completed:", event.payload.subscription.entity);
      break;
    default:
      console.log("Unhandled event:", event.event);
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
