import type { BunSQLDatabase } from 'drizzle-orm/bun-sql'

import { drizzle } from 'drizzle-orm/bun-sql'

import * as relations from './relations'
import * as tables from './tables'

const schema = { ...tables, ...relations }

export const db = drizzle(process.env.DATABASE_URL!, { schema })
export type Database = BunSQLDatabase<typeof schema>
