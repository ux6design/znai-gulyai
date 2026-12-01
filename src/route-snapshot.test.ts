import assert from "node:assert/strict";
import { test } from "node:test";

import { parseRouteSnapshot } from "./route-snapshot.ts";

test("requires a valid version so a saved route can be pinned to its snapshot", () => {
  const route = { id: "local-pilot", title: "Пилотный маршрут" };

  assert.deepEqual(parseRouteSnapshot({ ...route, version: 1 }), {
    ...route,
    version: 1,
  });
  assert.throws(() => parseRouteSnapshot(route), /Invalid route snapshot/);
  assert.throws(
    () => parseRouteSnapshot({ ...route, version: "1" }),
    /Invalid route snapshot/,
  );
});
