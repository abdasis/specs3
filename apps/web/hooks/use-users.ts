import { useTenant } from "@/contexts/tenant-context";
import { useApi } from "@/hooks/use-api";
import type { User } from "@lazizfinance/shared";
import { useQuery } from "@tanstack/react-query";

interface ApiResponse {
  data: User[];
  tenant?: {
    id: string;
    name: string;
  };
}

export function useUsers() {
  const { tenantId } = useTenant();
  const api = useApi();

  const fetchUsers = async (): Promise<User[]> => {
    console.log(`[useUsers] Starting fetchUsers, tenantId:`, tenantId);

    if (!tenantId) {
      console.log("[useUsers] No tenant selected, returning empty array");
      return [];
    }

    // Add small delay to ensure tenantId is properly set in context
    await new Promise((resolve) => setTimeout(resolve, 100));

    console.log(`[useUsers] Fetching users for tenant: ${tenantId}`);
    const response = await api.get("/users");
    console.log(`[useUsers] Response status: ${response.status}`);

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[useUsers] API Error: ${response.status} - ${errorText}`);
      throw new Error(`Failed to fetch users: ${errorText}`);
    }

    const result: ApiResponse = await response.json();
    console.log("[useUsers] API Response:", result);
    return result.data;
  };
  return useQuery({
    queryKey: ["users", tenantId],
    queryFn: fetchUsers,
    enabled: !!tenantId, // Only run query if tenant is selected
  });
}
