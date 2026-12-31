import type { APIRequestContext, APIResponse } from '@playwright/test';

interface CallOptions {
  /** Who is asking. Without a token the call is anonymous. */
  token?: string;
  data?: unknown;
  params?: Record<string, string | number>;
}

/** Sends requests to the practice API. The tests check the answers themselves. */
export class PracticeApi {
  constructor(private readonly request: APIRequestContext, private readonly url: string) {}

  get(path: string, options?: CallOptions): Promise<APIResponse> {
    return this.send('GET', path, options);
  }

  post(path: string, options?: CallOptions): Promise<APIResponse> {
    return this.send('POST', path, options);
  }

  put(path: string, options?: CallOptions): Promise<APIResponse> {
    return this.send('PUT', path, options);
  }

  patch(path: string, options?: CallOptions): Promise<APIResponse> {
    return this.send('PATCH', path, options);
  }

  delete(path: string, options?: CallOptions): Promise<APIResponse> {
    return this.send('DELETE', path, options);
  }

  private send(method: string, path: string, { token, data, params }: CallOptions = {}): Promise<APIResponse> {
    return this.request.fetch(`${this.url}${path}`, {
      method,
      ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
      ...(data ? { data } : {}),
      ...(params ? { params } : {}),
    });
  }
}
