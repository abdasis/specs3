import { useTenant } from "@/contexts/tenant-context";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3333";

export function useApi() {
  const { tenantId } = useTenant();

  console.log(`[useApi] Current tenantId from context:`, tenantId);

  const makeRequest = async (
    endpoint: string,
    options: RequestInit = {}
  ): Promise<Response> => {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    };

    // Add tenant header if tenant is selected
    if (tenantId) {
      headers["x-tenant"] = tenantId;
      console.log(
        `[API] Adding x-tenant header: ${tenantId} for endpoint: ${endpoint}`
      );
    } else {
      console.log(`[API] No tenant selected for endpoint: ${endpoint}`);
    }

    console.log(`[API] Making request to: ${API_BASE_URL}${endpoint}`);
    console.log(`[API] Headers:`, headers);

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    console.log(`[API] Response status: ${response.status}`);
    return response;
  };

  const get = (endpoint: string, options?: RequestInit) =>
    makeRequest(endpoint, { ...options, method: "GET" });

  const post = (endpoint: string, data?: any, options?: RequestInit) =>
    makeRequest(endpoint, {
      ...options,
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    });

  const put = (endpoint: string, data?: any, options?: RequestInit) =>
    makeRequest(endpoint, {
      ...options,
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    });

  const del = (endpoint: string, options?: RequestInit) =>
    makeRequest(endpoint, { ...options, method: "DELETE" });

  return {
    get,
    post,
    put,
    delete: del,
    makeRequest,
  };
}
