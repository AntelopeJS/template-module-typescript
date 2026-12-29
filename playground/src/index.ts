import { Log } from "antelopejs-module/dist/interfaces/template-module/beta";

export async function start(): Promise<void> {
  await Log("Hello world");
}
