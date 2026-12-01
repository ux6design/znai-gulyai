export type RouteSnapshot = {
  id: string;
  version: number;
  title: string;
};

export function parseRouteSnapshot(input: unknown): RouteSnapshot {
  if (
    !input ||
    typeof input !== "object" ||
    !("id" in input) ||
    typeof input.id !== "string" ||
    !input.id.trim() ||
    !("version" in input) ||
    typeof input.version !== "number" ||
    !Number.isSafeInteger(input.version) ||
    input.version < 1 ||
    !("title" in input) ||
    typeof input.title !== "string" ||
    !input.title.trim()
  ) {
    throw new Error("Invalid route snapshot");
  }

  return { id: input.id, version: input.version, title: input.title };
}
