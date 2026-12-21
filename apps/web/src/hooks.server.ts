import { SITE_ORIGIN } from "$lib/site";
import type { Handle } from "@sveltejs/kit";

const PROD_HOST = new URL(SITE_ORIGIN).hostname;

export const handle: Handle = async ({ event, resolve }) => {
  const response = await resolve(event);

  if (event.url.hostname !== PROD_HOST) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
};
