"use client";

import { createContext, useCallback, useEffect, useMemo, useState } from "react";

interface TokenContextType {
  token: string;
  setToken: (token: string) => void;
}

export const TokenContext = createContext<TokenContextType>({
  token: "",
  setToken: (token: string) => { },
});

export function TokenProvider({ children }: { children: React.ReactNode }) {
  const [token, setTokenState] = useState("");


  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("token") || "";
      setTokenState(storedToken);
    }
  }, []);

  // Memoize the setToken function to avoid unnecessary re-renders
  const setToken = useCallback((newToken: string) => {
    setTokenState(newToken);
    if (typeof window !== "undefined") {
      localStorage.setItem("token", newToken);
    }
  }, []);

  // Memoize the context value to avoid unnecessary re-renders
  const contextValue = useMemo(() => ({ token, setToken }), [token, setToken]);

  return <TokenContext value={contextValue}>{children}</TokenContext>;
}
