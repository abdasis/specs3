import { TenantSelector } from "@/components/tenant-selector";
import { UsersTable } from "@/components/users-table";

export default function Home() {
  return (
    <div className="min-h-screen">
      <TenantSelector />
      <main className="max-w-4xl mx-auto p-8 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Laziz Finance</h1>
          <p className="text-lg text-muted-foreground">
            Multi-tenant monorepo with AdonisJS API and Next.js frontend
          </p>
        </div>

        <UsersTable />
      </main>
    </div>
  );
}
