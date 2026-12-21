declare global {
  namespace App {
    interface Platform {
      env: {
        API: {
          fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
        };
      };
      caches?: {
        default: Cache;
      };
      ctx?: {
        waitUntil(promise: Promise<unknown>): void;
      };
    }
  }
  const __IS_PREVIEW__: boolean;
}

export {};
