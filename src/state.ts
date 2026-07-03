import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import { PokeAPI, type Pokemon } from "./pokeapi.js";

export type CLICommand = {
	name: string;
	description: string;
	callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
	rl: Interface;
	commands: Record<string, CLICommand>;
	pokeapi: PokeAPI;
	pokedex: Record<string, Pokemon>;
	nextLocationsURL: string | null;
	prevLocationsURL: string | null;
};

export function initState(): State {
	const rl = createInterface({
		input: process.stdin,
		output: process.stdout,
		prompt: "pokedex > ",
	});
  const pokeapi = new PokeAPI();

	const commands: Record<string, CLICommand> = {
		exit: {
			name: "exit",
			description: "Exits the pokedex",
			callback: commandExit,
		},
		help: {
			name: "help",
			description: "Provides the user with information on how to use this Pokedex",
			callback: commandHelp,
		},
		map: {
			name: "map",
			description: "Display the next 20 location areas",
			callback: commandMap,
		},
		mapb: {
			name: "mapb",
			description: "Display the previous 20 location areas",
			callback: commandMapBack,
		},
		explore: {
			name: "explore",
			description: "Explore a location area to find Pokemon",
			callback: commandExplore,
		},
		catch: {
			name: "catch",
			description: "Catch a Pokemon and add it to your Pokedex",
			callback: commandCatch,
		},
		inspect: {
			name: "inspect",
			description: "Inspect a caught Pokemon",
			callback: commandInspect,
		},
		pokedex: {
			name: "pokedex",
			description: "List all caught Pokemon",
			callback: commandPokedex,
		},
	};

	return {
		rl,
		commands,
		pokeapi,
		pokedex: {},
		nextLocationsURL: "https://pokeapi.co/api/v2/location-area?offset=0&limit=20",
		prevLocationsURL: null,
	};
}
