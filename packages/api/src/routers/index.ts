import type { RouterClient } from "@orpc/server";

import { send as contactSend } from "./contact";
import { contributions } from "./github";
import { health } from "./health";

export const appRouter = {
  contact: {
    send: contactSend,
  },
  github: {
    contributions,
  },
  health,
};
export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
