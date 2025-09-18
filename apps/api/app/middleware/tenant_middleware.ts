import Tenant from '#models/tenant'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class TenantMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const { request, response } = ctx

    // Extract tenant from x-tenant header
    const tenantId = request.header('x-tenant')

    if (!tenantId) {
      return response.badRequest({
        error: 'Tenant not specified. Include x-tenant header with tenant ID.',
      })
    }

    // Validate tenant exists and is active
    const tenant = await Tenant.query().where('tenantId', tenantId).where('isActive', true).first()

    if (!tenant) {
      return response.notFound({
        error: 'Tenant not found or inactive',
      })
    }

    // Add tenant to context for use in controllers
    ctx.tenant = tenant

    const output = await next()
    return output
  }
}

// Extend HttpContext type to include tenant
declare module '@adonisjs/core/http' {
  interface HttpContext {
    tenant?: Tenant
  }
}
