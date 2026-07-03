import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const normalizedInput = input.trim().toLowerCase();
  if (normalizedInput.length === 0) {
    return [];
  }

  return normalizedInput.split(/\s+/);
}

export async function startREPL(state: State): Promise<void> {
  const { rl, commands } = state;

  rl.on("line", async (line) => {
    const words = cleanInput(line);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = words[0];
    const args = words.slice(1);
    const command = commands[commandName];
    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      } else {
        console.log("an unknown error occurred");
      }
    }

    rl.prompt();
  });

  rl.prompt();

  await new Promise<void>((resolve) => {
    rl.once("close", () => resolve());
  });
}
