"use client";

import { useTenant } from "@/contexts/tenant-context";
import type { Tenant } from "@lazizfinance/shared";
import { useEffect, useState } from "react";

export function TenantSelector() {
  const { tenantId, setTenantId, tenant } = useTenant();
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTenants();
  }, []);

  const fetchTenants = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3333/tenants");
      const data = await response.json();
      console.log("Fetched tenants data:", data); // Debug log
      console.log("Individual tenants:", data.data); // Debug individual items

      // Debug each tenant to see the structure
      if (data.data) {
        data.data.forEach((tenant: any, index: number) => {
          console.log(`Tenant ${index}:`, {
            id: tenant.id,
            tenantId: tenant.tenantId,
            name: tenant.name,
          });
        });
      }

      setTenants(data.data || []);
    } catch (error) {
      console.error("Failed to fetch tenants:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTenantChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = event.target.value;
    console.log(`[TenantSelector] User selected tenant:`, selectedId);
    console.log(`[TenantSelector] Available tenants:`, tenants);

    // Find the selected tenant to verify the data
    const selectedTenant = tenants.find((t) => t.tenantId === selectedId);
    console.log(`[TenantSelector] Selected tenant object:`, selectedTenant);

    setTenantId(selectedId || null);
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-gray-50 border-b">
      <label htmlFor="tenant-select" className="font-medium">
        Select Tenant:
      </label>
      <select
        id="tenant-select"
        value={tenantId || ""}
        onChange={handleTenantChange}
        disabled={loading}
        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">No tenant selected</option>
        {tenants && tenants.length > 0 ? (
          tenants.map((t, index) => {
            console.log(
              `[TenantSelector] Rendering option for tenant:`,
              t.tenantId,
              t.name
            );
            return (
              <option key={t.tenantId || t.id || index} value={t.tenantId}>
                {t.name} ({t.tenantId})
              </option>
            );
          })
        ) : (
          <option disabled>No tenants available</option>
        )}
      </select>

      {tenant && (
        <div className="text-sm text-gray-600">
          Active: <span className="font-medium">{tenant.name}</span>
        </div>
      )}

      {loading && (
        <div className="text-sm text-gray-500">Loading tenants...</div>
      )}
    </div>
  );
}
