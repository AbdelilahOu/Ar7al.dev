import { createApiClient } from "$lib/server/api";
import { SITE_EMAIL } from "$lib/site";
import { ORPCError } from "@orpc/client";
import { json } from "@sveltejs/kit";

import type { RequestHandler } from "./$types";

export const POST: RequestHandler = async ({ request, platform }) => {
  const api = platform?.env?.API;
  if (!api) {
    return json(
      {
        error: `Contact service is temporarily unavailable. Please email ${SITE_EMAIL}.`,
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request body." }, { status: 400 });
  }

  const clientIp =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    null;

  try {
    const apiClient = createApiClient(api, clientIp);
    const result = await apiClient.contact.send(
      body as Parameters<typeof apiClient.contact.send>[0],
    );
    return json(result);
  } catch (err) {
    if (err instanceof ORPCError) {
      return json({ error: err.message }, { status: err.status });
    }
    const message =
      err instanceof Error
        ? err.message
        : "Could not send your message right now. Please try again.";
    return json({ error: message }, { status: 500 });
  }
};
