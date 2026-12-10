// TypeScript ledger queries for the naira-pay-demo fixture (GAD-022: SQL built from values).
import { Pool } from "pg";
import { Op, QueryTypes, Sequelize } from "sequelize";
import { DataSource } from "typeorm";
import { PrismaClient, Prisma } from "@prisma/client";
import knex from "knex";

const pool = new Pool();
const sequelize = new Sequelize(process.env.DATABASE_URL as string);
const dataSource = new DataSource({ type: "postgres" });
const prisma = new PrismaClient();
const db = knex({ client: "pg" });

// --- parameterised queries ---

export async function accountBalance(accountId: string) {
  return pool.query("SELECT balance FROM accounts WHERE id = $1", [accountId]);
}

export async function transfersFor(userId: string) {
  return sequelize.query("SELECT * FROM transfers WHERE user_id = :userId", {
    replacements: { userId },
    type: QueryTypes.SELECT,
  });
}

const SORT_QUERIES: Record<string, string> = {
  posted_at: "SELECT * FROM ledger ORDER BY posted_at",
  amount: "SELECT * FROM ledger ORDER BY amount",
  id: "SELECT * FROM ledger ORDER BY id",
};

export async function sortedLedger(column: string) {
  const sql = SORT_QUERIES[column];
  if (!sql) throw new Error("unsupported sort column");
  return dataSource.query(sql);
}

export async function searchPayees(name: string) {
  return prisma.$queryRaw`SELECT * FROM payees WHERE name LIKE ${"%" + name + "%"}`;
}

export async function reversal(ref: string) {
  return db.raw("UPDATE transfers SET status = 'reversed' WHERE ref = ?", [ref]);
}

export function largeTransfers(minimum: number) {
  return { amount: { [Op.gt]: minimum } };
}

// --- compliant lookalikes: values passed separately, or parameterised by the library ---

export async function accountBalanceSafe(accountId: string) {
  return pool.query("SELECT balance FROM accounts WHERE id = $1", [accountId]);
}

export async function transfersForSafe(userId: string) {
  return sequelize.query("SELECT * FROM transfers WHERE user_id = :userId", {
    replacements: { userId },
    type: QueryTypes.SELECT,
  });
}

export async function searchPayeesSafe(name: string) {
  return prisma.$queryRaw`SELECT * FROM payees WHERE name LIKE ${"%" + name + "%"}`;
}

export async function payeesByIds(ids: string[]) {
  return prisma.$queryRaw(Prisma.sql`SELECT * FROM payees WHERE id IN (${Prisma.join(ids)})`);
}

export async function reversalSafe(ref: string) {
  return db.raw("UPDATE transfers SET status = 'reversed' WHERE ref = ?", [ref]);
}

export function auditMessage(ref: string) {
  console.log(`reversal requested for ${ref}`);  // a template literal that never reaches a database call
}
