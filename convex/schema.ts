import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    image: v.optional(v.string()),
    clerkId: v.string(),
    plan: v.optional(v.string()),
    razorpayCustomerId: v.optional(v.string()),
    razorpaySubscriptionId: v.optional(v.string()),
  })
    .index("by_email", ["email"])
    .index("by_clerkId", ["clerkId"]),

  workspaces: defineTable({
    name: v.string(),
    ownerId: v.id("users"),
    slug: v.string(),
    plan: v.string(),
    razorpaySubscriptionId: v.optional(v.string()),
  })
    .index("by_ownerId", ["ownerId"])
    .index("by_slug", ["slug"]),

  projects: defineTable({
    name: v.string(),
    workspaceId: v.id("workspaces"),
    description: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_workspaceId", ["workspaceId"]),

  subscriptions: defineTable({
    userId: v.id("users"),
    razorpaySubscriptionId: v.string(),
    razorpayPlanId: v.string(),
    status: v.string(),
    currentPeriodStart: v.number(),
    currentPeriodEnd: v.number(),
    cancelAtPeriodEnd: v.optional(v.boolean()),
  })
    .index("by_userId", ["userId"])
    .index("by_razorpaySubscriptionId", ["razorpaySubscriptionId"]),

  invoices: defineTable({
    userId: v.id("users"),
    razorpayInvoiceId: v.string(),
    amount: v.number(),
    currency: v.string(),
    status: v.string(),
    createdAt: v.number(),
  }).index("by_userId", ["userId"]),

  emails: defineTable({
    from: v.string(),
    to: v.array(v.string()),
    subject: v.string(),
    body: v.string(),
    status: v.string(),
    createdAt: v.number(),
  }).index("by_to", ["to"]),
});
