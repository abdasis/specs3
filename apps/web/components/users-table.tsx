"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTenant } from "@/contexts/tenant-context";
import { useUsers } from "@/hooks/use-users";

export function UsersTable() {
  const { tenantId, tenant } = useTenant();
  const { data: users, isLoading, error, refetch } = useUsers();

  if (!tenantId) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-lg text-gray-500">
          Please select a tenant to view users
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-lg">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 space-y-4">
        <div className="text-lg text-red-600">Error loading users</div>
        <Button onClick={() => refetch()}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Users</h2>
          {tenant && (
            <p className="text-sm text-gray-600">
              Showing users for tenant:{" "}
              <span className="font-medium">{tenant.name}</span>
            </p>
          )}
        </div>
        <Button onClick={() => refetch()}>Refresh</Button>
      </div>

      <Table>
        <TableCaption>
          A list of users for {tenant?.name || tenantId}.
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Full Name</TableHead>
            <TableHead>Tenant ID</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users && users.length > 0 ? (
            users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.id}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.full_name}</TableCell>
                <TableCell>{user.tenant_id}</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-gray-500">
                No users found for this tenant
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
