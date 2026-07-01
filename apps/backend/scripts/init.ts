import { migrate } from 'drizzle-orm/bun-sql/migrator'

import { db } from '../src/database/instance'
import { usersTable } from '../src/database/tables/users.sql'

console.log('Running database migrations...')
try {
  await migrate(db, { migrationsFolder: 'drizzle' })
  console.log('Migrations completed successfully.')
} catch (error) {
  console.error('Migration failed:', error)
  process.exit(1)
}

console.log('Seeding admin user...')
try {
  await db
    .insert(usersTable)
    .values({
      fullName: 'Admin',
      userName: 'admin',
      passwordHash: await Bun.password.hash(process.env.ADMIN_PASSWORD || 'password'),
      role: 'admin',
    })
    .onConflictDoNothing()
  console.log('Admin seeded successfully.')
} catch (error) {
  console.error('Seeding failed:', error)
  process.exit(1)
}

process.exit(0)
