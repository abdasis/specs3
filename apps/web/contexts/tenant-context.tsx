"use client";

import type { Tenant } from "@lazizfinance/shared";
import { createContext, useContext, useEffect, useState } from "react";

interface TenantContextType {
  tenant: Tenant | null;
  tenantId: string | null;
  isLoading: boolean;
  setTenantId: (id: string | null) => void;
}

const TenantContext = createContext<TenantContextType>({
  tenant: null,
  tenantId: null,
  isLoading: true,
  setTenantId: () => {},
});

export function TenantProvider({ children }: { children: React.ReactNode }) {
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [tenantId, setTenantId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSetTenantId = (id: string | null) => {
    console.log(`[TenantContext] Setting tenantId to:`, id);
    setTenantId(id);
  };

  useEffect(() => {
    console.log(`[TenantContext] tenantId changed to:`, tenantId);
    if (tenantId) {
      fetchTenant(tenantId);
    } else {
      setTenant(null);
      setIsLoading(false);
    }
  }, [tenantId]);

  const fetchTenant = async (id: string) => {
    try {
      setIsLoading(true);
      // Fetch all tenants and find the one with matching ID
      const response = await fetch(`http://localhost:3333/tenants`);
      const data = await response.json();

      const tenantData = data.data.find((t: Tenant) => t.tenantId === id);
      setTenant(tenantData || null);
    } catch (error) {
      console.error("Failed to fetch tenant:", error);
      setTenant(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TenantContext.Provider
      value={{ tenant, tenantId, isLoading, setTenantId: handleSetTenantId }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error("useTenant must be used within a TenantProvider");
  }
  return context;
};
