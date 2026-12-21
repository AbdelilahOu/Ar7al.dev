import { createApiClient } from "$lib/server/api";
import { json } from "@sveltejs/kit";

import type { RequestHandler } from "./$types";

const CACHE_CONTROL = "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";

export const GET: RequestHandler = async ({ url, platform }) => {
  const currentYear = new Date().getFullYear();
  const rawYear = Number(url.searchParams.get("year") ?? currentYear);
  const year =
    Number.isInteger(rawYear) && rawYear >= 2008 && rawYear <= currentYear + 1
      ? rawYear
      : currentYear;

  const cache = platform?.caches?.default;
  const cacheKey = new Request(`https://ar7al.dev/api/github/contributions?year=${year}`);

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  if (!platform?.env?.API) {
    return json(null, { headers: { "Cache-Control": "no-store" } });
  }

  try {
    const apiClient = createApiClient(platform.env.API);
    const data = await apiClient.github.contributions({ year });
    const response = json(data, {
      headers: {
        "Cache-Control": CACHE_CONTROL,
      },
    });

    if (cache && data && Object.keys(data.cal).length > 0) {
      const putPromise = cache.put(cacheKey, response.clone());
      if (platform.ctx) platform.ctx.waitUntil(putPromise);
      else await putPromise;
    }

    return response;
  } catch {
    return json(null, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
};
