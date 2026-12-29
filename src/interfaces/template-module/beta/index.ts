import { InterfaceFunction } from "@antelopejs/interface-core";

/** Logs a message. */
export const Log = InterfaceFunction<(message: string) => Promise<void>>();
