import { afterEach, describe, expect, test, vi } from "vitest";
import { Cache } from "./pokecache.js";

afterEach(() => {
  vi.useRealTimers();
});

describe("Cache", () => {
  test.concurrent.each([
    {
      key: "locations:page-1",
      value: { next: "page-2" },
    },
    {
      key: "location:canalave-city-area",
      value: { id: 1 },
    },
  ])("stores and retrieves value for $key", ({ key, value }) => {
    const cache = new Cache(1000);

    cache.add(key, value);
    const entry = cache.get<typeof value>(key);

    expect(entry).toBeDefined();
    expect(entry?.val).toEqual(value);

    cache.stopReapLoop();
  });

  test("reaps entries older than interval", () => {
    vi.useFakeTimers();
    const cache = new Cache(50);

    cache.add("old", { a: 1 });
    vi.advanceTimersByTime(110);

    expect(cache.get<{ a: number }>("old")).toBeUndefined();

    cache.stopReapLoop();
  });
});
