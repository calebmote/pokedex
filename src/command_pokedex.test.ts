import { beforeEach, describe, expect, test, vi } from "vitest";
import { commandPokedex } from "./command_pokedex.js";
import type { State } from "./state.js";

let logSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);
});

describe("commandPokedex", () => {
  test("prints all caught pokemon names", async () => {
    const state = {
      pokedex: {
        pidgey: {} as never,
        caterpie: {} as never,
      },
    } as unknown as State;

    await commandPokedex(state);

    expect(logSpy).toHaveBeenNthCalledWith(1, "Your Pokedex:");
    expect(logSpy).toHaveBeenNthCalledWith(2, " - pidgey");
    expect(logSpy).toHaveBeenNthCalledWith(3, " - caterpie");
  });
});
