import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import User from './user.js'

export default class Tenant extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare tenantId: string

  @column()
  declare name: string

  @column()
  declare domain: string | null

  @column()
  declare subdomain: string | null

  @column({
    prepare: (value: Record<string, any>) => JSON.stringify(value),
    consume: (value: string | null) => {
      if (!value) return {}
      try {
        return JSON.parse(value)
      } catch {
        return {}
      }
    },
  })
  declare settings: Record<string, any>

  @column()
  declare isActive: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasMany(() => User, {
    foreignKey: 'tenantId',
    localKey: 'tenantId',
  })
  declare users: HasMany<typeof User>
}
