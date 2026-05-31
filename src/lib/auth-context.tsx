import { createContext, useContext, ReactNode } from "react";

interface AuthContextType {
  clerkId: string | null;
}

export const AuthContext = createContext<AuthContextType>({
  clerkId: null,
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({
  children,
  clerkId,
}: {
  children: ReactNode;
  clerkId: string | null;
}) {
  return (
    <AuthContext.Provider value={{ clerkId }}>
      {children}
    </AuthContext.Provider>
  );
}
