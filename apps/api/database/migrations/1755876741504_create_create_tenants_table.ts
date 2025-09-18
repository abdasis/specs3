import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'tenants'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('tenant_id').unique().notNullable()
      table.string('name').notNullable()
      table.string('domain').nullable()
      table.string('subdomain').nullable()
      table.json('settings').defaultTo('{}')
      table.boolean('is_active').defaultTo(true)

      table.timestamp('created_at')
      table.timestamp('updated_at')

      table.index(['tenant_id'])
      table.index(['domain'])
      table.index(['subdomain'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
