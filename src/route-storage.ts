import type { SQLiteDatabase } from "expo-sqlite";

import { parseRouteSnapshot, type RouteSnapshot } from "./route-snapshot.ts";

type MigrationTransaction = {
  getFirstAsync<T>(sql: string): Promise<T | null>;
  execAsync(sql: string): Promise<void>;
};

export async function migrate(db: {
  withExclusiveTransactionAsync(
    task: (tx: MigrationTransaction) => Promise<void>,
  ): Promise<void>;
}) {
  await db.withExclusiveTransactionAsync(async (tx) => {
    const version = await tx.getFirstAsync<{ user_version: number }>(
      "PRAGMA user_version",
    );
    if (version?.user_version !== 0) return;

    await tx.execAsync(`
      CREATE TABLE route_snapshots (
        id TEXT NOT NULL,
        version INTEGER NOT NULL,
        title TEXT NOT NULL,
        PRIMARY KEY (id, version)
      );
      PRAGMA user_version = 1;
    `);
  });
}

export async function saveRoute(db: SQLiteDatabase, route: RouteSnapshot) {
  await db.runAsync(
    "INSERT INTO route_snapshots (id, version, title) VALUES (?, ?, ?) ON CONFLICT (id, version) DO NOTHING",
    route.id,
    route.version,
    route.title,
  );
}

export async function loadRoute(
  db: {
    getFirstAsync(sql: string, id: string, version: number): Promise<unknown>;
  },
  { id, version }: RouteSnapshot,
) {
  const row = await db.getFirstAsync(
    "SELECT id, version, title FROM route_snapshots WHERE id = ? AND version = ?",
    id,
    version,
  );
  return row === null ? null : parseRouteSnapshot(row);
}
