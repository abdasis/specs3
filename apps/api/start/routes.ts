/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import Tenant from '#models/tenant'
import User from '#models/user'
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

// Public routes
router.get('/', async () => {
  return {
    hello: 'world',
    message: 'Multi-tenant API with header identification (x-tenant)',
  }
})

// Tenant management routes
router.post('/tenants', async ({ request, response }) => {
  const { tenant_id, name, domain, subdomain } = request.only([
    'tenant_id',
    'name',
    'domain',
    'subdomain',
  ])

  const existingTenant = await Tenant.findBy('tenant_id', tenant_id)
  if (existingTenant) {
    return response.conflict({ error: 'Tenant already exists' })
  }

  const tenant = await Tenant.create({
    tenantId: tenant_id,
    name,
    domain,
    subdomain,
    settings: {},
    isActive: true,
  })

  return { data: tenant }
})

router.get('/tenants', async () => {
  const tenants = await Tenant.query().where('is_active', true)
  return { data: tenants }
})

// Tenant-specific routes (with header-based identification)
router
  .group(() => {
    router.get('/users', async ({ tenant, response }) => {
      if (!tenant) {
        return response.badRequest({ error: 'Tenant context not found' })
      }

      const users = await User.query().where('tenantId', tenant.tenantId)

      return {
        data: users.map((user) => ({
          id: user.id,
          email: user.email,
          full_name: user.fullName,
          tenant_id: user.tenantId,
          created_at: user.createdAt,
        })),
        tenant: {
          id: tenant.tenantId,
          name: tenant.name,
        },
      }
    })

    router.post('/users', async ({ request, tenant, response }) => {
      if (!tenant) {
        return response.badRequest({ error: 'Tenant context not found' })
      }

      const { email, full_name, password } = request.only(['email', 'full_name', 'password'])

      const user = await User.create({
        email,
        fullName: full_name,
        password,
        tenantId: tenant.tenantId,
      })

      return {
        data: {
          id: user.id,
          email: user.email,
          full_name: user.fullName,
          tenant_id: user.tenantId,
        },
      }
    })
  })
  .use(middleware.tenant())
