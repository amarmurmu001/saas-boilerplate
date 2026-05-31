import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getInvoicesByUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("invoices")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

export const createInvoice = mutation({
  args: {
    userId: v.id("users"),
    razorpayInvoiceId: v.string(),
    amount: v.number(),
    currency: v.string(),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("invoices", {
      userId: args.userId,
      razorpayInvoiceId: args.razorpayInvoiceId,
      amount: args.amount,
      currency: args.currency,
      status: args.status,
      createdAt: Date.now(),
    });
  },
});
