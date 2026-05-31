import type { APIRoute } from "astro";

export const POST: APIRoute = async (context) => {
  const { isAuthenticated } = context.locals.auth();

  if (isAuthenticated) {
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  return context.redirect("/sign-in");
};
