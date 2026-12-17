import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { AppRouterClient } from "@portfolio/api/routers/index";

export interface ApiBinding {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

export function createApiClient(api: ApiBinding, clientIp?: string | null): AppRouterClient {
  const link = new RPCLink({
    url: "http://api.internal/rpc",
    headers: () => (clientIp ? { "cf-connecting-ip": clientIp } : {}),
    fetch: (request, init) => api.fetch(request, init),
  });

  return createORPCClient(link);
}
