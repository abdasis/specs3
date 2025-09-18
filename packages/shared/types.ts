export interface User {
  id: string;
  email: string;
  full_name?: string;
  tenant_id: string;
  created_at?: string;
  updated_at?: string;
}

export interface Tenant {
  id: number;
  tenantId: string; // Changed from tenant_id to tenantId to match API response
  name: string;
  domain?: string;
  subdomain?: string;
  settings: Record<string, any>;
  isActive: boolean; // Changed from is_active to isActive
  createdAt: string; // Changed from created_at to createdAt
  updatedAt: string; // Changed from updated_at to updatedAt
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
