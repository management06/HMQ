"use client"

import React, { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/useAuthStore";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = React.useState(() => new QueryClient());
  const fetchSession = useAuthStore((s) => s.fetchSession);

  useEffect(() => {
    // attempt to hydrate session on client boot
    fetchSession();
  }, [fetchSession]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

export default Providers;
