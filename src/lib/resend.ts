import { Resend } from "resend";
import { welcomeEmail } from "../../emails/welcome";
import { passwordResetEmail } from "../../emails/password-reset";
import { subscriptionConfirmedEmail } from "../../emails/subscription-confirmed";
import { paymentFailedEmail } from "../../emails/payment-failed";

if (!process.env.RESEND_API_KEY) {
  throw new Error("Missing RESEND_API_KEY environment variable");
}

export const resend = new Resend(process.env.RESEND_API_KEY);

export const FROM_EMAIL = process.env.FROM_EMAIL || "SaaS <onboarding@resend.dev>";

export async function sendWelcomeEmail(to: string, name: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: "Welcome to SaaS Boilerplate!",
    html: welcomeEmail(name),
  });
}

export async function sendPasswordResetEmail(to: string, resetUrl: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: "Reset your password",
    html: passwordResetEmail(resetUrl),
  });
}

export async function sendSubscriptionConfirmation(to: string, planName: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: `Subscription Confirmed - ${planName} Plan`,
    html: subscriptionConfirmedEmail(planName),
  });
}

export async function sendPaymentFailedEmail(to: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject: "Payment Failed",
    html: paymentFailedEmail(),
  });
}
