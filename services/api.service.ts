export interface ApiServiceOptions {
  baseURL?: string;
  version?: string;
  scope?: string;
  headers?: Record<string, string>;
}

export class ApiService {
  protected baseURL: string =
    process.env.API_URL || 'https://gain-lines-manufacturing-topic.trycloudflare.com';
  protected version?: string;
  protected scope?: string;
  protected headers: Record<string, string>;
  protected authTokenCookieName: string = 'auth_token';

  constructor(options: ApiServiceOptions) {
    this.version = options.version;
    this.scope = options.scope;
    this.headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };
    this.baseURL = `${options.baseURL || this.baseURL}${
      options.version ? `/v${options.version}` : ''
    }`;
  }

  protected buildUrl(path: string): string {
    const scopePath = this.scope ? `/${this.scope}` : '';
    return `${this.baseURL}${scopePath}${path}`;
  }

  protected async request<T>(
    method: string,
    path: string,
    body?: unknown,
    customHeaders?: Record<string, string>
  ): Promise<T> {
    const url = this.buildUrl(path);
    const headers = { ...this.headers, ...(customHeaders || {}) };

    const options: RequestInit = {
      method,
    };

    if (method !== 'GET') {
      options.headers = headers;
      options.body = body ? JSON.stringify(body) : undefined;
    }

    console.log(`Making ${method} request to ${url} with options:`, options);

    const response = await fetch(url, options);
    console.log(`Request to ${url} responded with status ${response.status}`);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error [${response.status}]: ${errorText}`);
    }

    try {
      return (await response.json()) as T;
    } catch {
      return {} as T;
    }
  }

  protected get<T>(path: string, headers?: Record<string, string>): Promise<T> {
    return this.request<T>('GET', path, undefined, headers);
  }

  protected post<T, Data = unknown>(
    path: string,
    data?: Data,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.request<T>('POST', path, data, headers);
  }

  protected put<T, Data>(path: string, data?: Data, headers?: Record<string, string>): Promise<T> {
    return this.request<T>('PUT', path, data, headers);
  }

  protected patch<T, Data>(
    path: string,
    data?: Data,
    headers?: Record<string, string>
  ): Promise<T> {
    return this.request<T>('PATCH', path, data, headers);
  }

  protected delete<T>(path: string, headers?: Record<string, string>): Promise<T> {
    return this.request<T>('DELETE', path, undefined, headers);
  }
}
