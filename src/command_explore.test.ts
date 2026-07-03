import { beforeEach, describe, expect, test, vi } from "vitest";
import { commandExplore } from "./command_explore.js";
import type { State } from "./state.js";
import type { Location } from "./pokeapi.js";

let logSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);
});

describe("commandExplore", () => {
  test("throws if no location area argument is provided", async () => {
    const state = {
      pokeapi: {
        fetchLocation: vi.fn(),
      },
    } as unknown as State;

    await expect(commandExplore(state)).rejects.toThrow("you must provide a location area name");
    expect(state.pokeapi.fetchLocation).not.toHaveBeenCalled();
  });

  test("prints encountered Pokemon for a location area", async () => {
    const location: Location = {
      id: 1,
      name: "pastoria-city-area",
      game_index: 1,
      encounter_method_rates: [],
      location: {
        name: "pastoria-city",
        url: "https://pokeapi.co/api/v2/location/1/",
      },
      names: [],
      pokemon_encounters: [
        {
          pokemon: {
            name: "tentacool",
            url: "https://pokeapi.co/api/v2/pokemon/72/",
          },
          version_details: [],
        },
        {
          pokemon: {
            name: "magikarp",
            url: "https://pokeapi.co/api/v2/pokemon/129/",
          },
          version_details: [],
        },
      ],
    };

    const state = {
      pokeapi: {
        fetchLocation: vi.fn().mockResolvedValue(location),
      },
    } as unknown as State;

    await commandExplore(state, "pastoria-city-area");

    expect(state.pokeapi.fetchLocation).toHaveBeenCalledWith("pastoria-city-area");
    expect(logSpy).toHaveBeenNthCalledWith(1, "Exploring pastoria-city-area...");
    expect(logSpy).toHaveBeenNthCalledWith(2, "Found Pokemon:");
    expect(logSpy).toHaveBeenNthCalledWith(3, " - tentacool");
    expect(logSpy).toHaveBeenNthCalledWith(4, " - magikarp");
  });
});
