declare global {
  namespace App {
    interface Platform {
      env: {
        API: {
          fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
        };
      };
    }
  }
  const __IS_PREVIEW__: boolean;
}

export {};
