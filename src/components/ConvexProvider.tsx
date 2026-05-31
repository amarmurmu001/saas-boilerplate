import { ConvexProvider as Provider, ConvexReactClient } from "convex/react";
import { ReactNode } from "react";
import { AuthProvider } from "../lib/auth-context";

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL);

interface ConvexProviderProps {
  children: ReactNode;
  clerkId?: string | null;
}

export default function ConvexProvider({
  children,
  clerkId = null,
}: ConvexProviderProps) {
  return (
    <Provider client={convex}>
      <AuthProvider clerkId={clerkId}>
        {children}
      </AuthProvider>
    </Provider>
  );
}
