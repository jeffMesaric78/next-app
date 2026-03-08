import "server-only"; // Ensures this code only runs on the server

import { Pool, QueryResult, QueryResultRow } from "pg";
import pg from "pg";

const poolConfig = {
  connectionString: process.env.POSTGRES_URL,
  //user: process.env.POSTGRES_USER,
  //host: process.env.POSTGRES_HOST,
  //database: process.env.POSTGRES_DATABASE,
  //password: process.env.POSTGRES_PASSWORD,
  //port: parseInt(process.env.POSTGRES_PORT || '5432'),
  // Add SSL options if connecting to a hosted database (e.g., Vercel Postgres)
  ssl:
    process.env.POSTGRES_SSL === "true" ? { rejectUnauthorized: false } : false,
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle connections after 30 seconds
  connectionTimeoutMillis: 2000, // How long to try connecting before timing out
};

const pool = new pg.Pool(poolConfig);

export async function query2<T extends QueryResultRow = any>(
  text: string,
  params?: any[],
): Promise<QueryResult<T>> {
  //const result: QueryResult<T> = await pool.query(text, params);
  return pool.query<T>(text, params);
}

export async function query(text: string, params?: any[]) {
  return pool.query(text, params);
}
