"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/cart-store";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient());
  const setHydrated = useCartStore((state) => state.setHydrated);

  useEffect(() => {
    void Promise.resolve(useCartStore.persist.rehydrate()).then(() =>
      setHydrated(true),
    );
  }, [setHydrated]);

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
