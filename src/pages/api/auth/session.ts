import type { APIRoute } from "astro";

export const POST: APIRoute = async (context) => {
  const { isAuthenticated, userId } = context.locals.auth();

  if (!isAuthenticated || !userId) {
    return new Response(JSON.stringify({ error: "Not authenticated" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(
    JSON.stringify({
      user: {
        id: userId,
        isAuthenticated: true,
      },
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
};
