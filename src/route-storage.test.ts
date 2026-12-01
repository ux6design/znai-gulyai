import assert from "node:assert/strict";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import { test } from "node:test";

import { loadRoute, migrate } from "./route-storage.ts";

test("reads route versions from the migrated database and rejects malformed snapshots", async () => {
  const sqlite = new DatabaseSync(":memory:");
  try {
    const db = {
      async getFirstAsync<T>(source: string, ...params: SQLInputValue[]) {
        return (sqlite.prepare(source).get(...params) as T | undefined) ?? null;
      },
      async execAsync(source: string) {
        sqlite.exec(source);
      },
    };
    await migrate({
      async withExclusiveTransactionAsync(task) {
        sqlite.exec("BEGIN");
        try {
          await task(db);
          sqlite.exec("COMMIT");
        } catch (error) {
          sqlite.exec("ROLLBACK");
          throw error;
        }
      },
    });
    sqlite.exec(`
      INSERT INTO route_snapshots (id, version, title)
      VALUES ('pilot', 1, 'Pilot'), ('pilot', 2, ' ');
    `);
    const route = { id: "pilot", version: 1, title: "Pilot" };

    assert.deepEqual(await loadRoute(db, route), route);
    await assert.rejects(
      loadRoute(db, { ...route, version: 2 }),
      /Invalid route snapshot/,
    );
    assert.equal(await loadRoute(db, { ...route, version: 3 }), null);
  } finally {
    sqlite.close();
  }
});
