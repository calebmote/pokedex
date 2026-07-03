import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  const pokemonName = args[0];
  if (!pokemonName) {
    throw new Error("you must provide a pokemon name");
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

  // Higher base experience means lower catch chance.
  const catchChance = Math.max(0.1, 1 - pokemon.base_experience / 500);
  const wasCaught = Math.random() < catchChance;

  if (wasCaught) {
    state.pokedex[pokemon.name] = pokemon;
    console.log(`${pokemon.name} was caught!`);
    console.log("You may now inspect it with the inspect command.");
    return;
  }

  console.log(`${pokemon.name} escaped!`);
}
