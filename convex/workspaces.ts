import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getWorkspaceBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("workspaces")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
  },
});

export const getWorkspacesByOwner = query({
  args: { ownerId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("workspaces")
      .withIndex("by_ownerId", (q) => q.eq("ownerId", args.ownerId))
      .collect();
  },
});

export const createWorkspace = mutation({
  args: {
    name: v.string(),
    ownerId: v.id("users"),
    slug: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("workspaces")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (existing) {
      throw new Error("Workspace slug already exists");
    }

    return await ctx.db.insert("workspaces", {
      name: args.name,
      ownerId: args.ownerId,
      slug: args.slug,
      plan: "free",
    });
  },
});

export const updateWorkspacePlan = mutation({
  args: {
    workspaceId: v.id("workspaces"),
    plan: v.string(),
    razorpaySubscriptionId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.workspaceId, {
      plan: args.plan,
      razorpaySubscriptionId: args.razorpaySubscriptionId,
    });
  },
});
