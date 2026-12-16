import pg from 'pg';

// Return `date` columns as plain "YYYY-MM-DD" strings. The default turns them into local-midnight
// Date objects, which shift to the previous day once serialised to UTC.
pg.types.setTypeParser(1082, (v: string) => v);

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL ?? 'postgres://localhost:5433/cinerie' });
