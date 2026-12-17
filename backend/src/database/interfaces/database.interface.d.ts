type Database = import('drizzle-orm/node-postgres').NodePgDatabase<
  typeof import('../database.relations').relations
>;
