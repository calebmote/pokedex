import { beforeEach, describe, expect, test, vi } from "vitest";
import { commandInspect } from "./command_inspect.js";
import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

let logSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);
});

describe("commandInspect", () => {
  test("prints not-caught message when pokemon is missing", async () => {
    const state = {
      pokedex: {},
    } as unknown as State;

    await commandInspect(state, "pidgey");

    expect(logSpy).toHaveBeenCalledWith("you have not caught that pokemon");
  });

  test("prints pokemon details from pokedex", async () => {
    const pidgey: Pokemon = {
      id: 16,
      name: "pidgey",
      height: 3,
      weight: 18,
      base_experience: 50,
      stats: [
        {
          base_stat: 40,
          effort: 0,
          stat: {
            name: "hp",
            url: "https://pokeapi.co/api/v2/stat/1/",
          },
        },
        {
          base_stat: 45,
          effort: 0,
          stat: {
            name: "attack",
            url: "https://pokeapi.co/api/v2/stat/2/",
          },
        },
      ],
      types: [
        {
          slot: 1,
          type: {
            name: "normal",
            url: "https://pokeapi.co/api/v2/type/1/",
          },
        },
        {
          slot: 2,
          type: {
            name: "flying",
            url: "https://pokeapi.co/api/v2/type/3/",
          },
        },
      ],
    };

    const state = {
      pokedex: {
        pidgey,
      },
    } as unknown as State;

    await commandInspect(state, "pidgey");

    expect(logSpy).toHaveBeenNthCalledWith(1, "Name: pidgey");
    expect(logSpy).toHaveBeenNthCalledWith(2, "Height: 3");
    expect(logSpy).toHaveBeenNthCalledWith(3, "Weight: 18");
    expect(logSpy).toHaveBeenNthCalledWith(4, "Stats:");
    expect(logSpy).toHaveBeenNthCalledWith(5, "  -hp: 40");
    expect(logSpy).toHaveBeenNthCalledWith(6, "  -attack: 45");
    expect(logSpy).toHaveBeenNthCalledWith(7, "Types:");
    expect(logSpy).toHaveBeenNthCalledWith(8, "  - normal");
    expect(logSpy).toHaveBeenNthCalledWith(9, "  - flying");
  });
});
