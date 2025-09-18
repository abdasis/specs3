import Tenant from '#models/tenant'
import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Create demo tenants
    const tenant1 = await Tenant.firstOrCreate(
      { tenantId: 'acme-corp' },
      {
        tenantId: 'acme-corp',
        name: 'ACME Corporation',
        domain: 'acme-corp.example.com',
        subdomain: 'acme',
        isActive: true,
      }
    )

    const tenant2 = await Tenant.firstOrCreate(
      { tenantId: 'demo-company' },
      {
        tenantId: 'demo-company',
        name: 'Demo Company Ltd',
        domain: 'demo.example.com',
        subdomain: 'demo',
        isActive: true,
      }
    )

    const tenant3 = await Tenant.firstOrCreate(
      { tenantId: 'startup-inc' },
      {
        tenantId: 'startup-inc',
        name: 'Startup Inc',
        domain: 'startup.example.com',
        subdomain: 'startup',
        isActive: true,
      }
    )

    // Create users for each tenant
    await User.firstOrCreate(
      { email: 'admin@acme-corp.com' },
      {
        email: 'admin@acme-corp.com',
        fullName: 'ACME Admin',
        password: 'password123',
        tenantId: tenant1.tenantId,
      }
    )

    await User.firstOrCreate(
      { email: 'user@acme-corp.com' },
      {
        email: 'user@acme-corp.com',
        fullName: 'John Doe',
        password: 'password123',
        tenantId: tenant1.tenantId,
      }
    )

    await User.firstOrCreate(
      { email: 'admin@demo.com' },
      {
        email: 'admin@demo.com',
        fullName: 'Demo Admin',
        password: 'password123',
        tenantId: tenant2.tenantId,
      }
    )

    await User.firstOrCreate(
      { email: 'jane@demo.com' },
      {
        email: 'jane@demo.com',
        fullName: 'Jane Smith',
        password: 'password123',
        tenantId: tenant2.tenantId,
      }
    )

    // Create users for startup-inc tenant
    await User.firstOrCreate(
      { email: 'founder@startup.com' },
      {
        email: 'founder@startup.com',
        fullName: 'Alex Founder',
        password: 'password123',
        tenantId: tenant3.tenantId,
      }
    )

    await User.firstOrCreate(
      { email: 'dev@startup.com' },
      {
        email: 'dev@startup.com',
        fullName: 'Sarah Developer',
        password: 'password123',
        tenantId: tenant3.tenantId,
      }
    )

    await User.firstOrCreate(
      { email: 'manager@startup.com' },
      {
        email: 'manager@startup.com',
        fullName: 'Mike Manager',
        password: 'password123',
        tenantId: tenant3.tenantId,
      }
    )

    console.log('✅ Tenants and users seeded successfully')
  }
}
