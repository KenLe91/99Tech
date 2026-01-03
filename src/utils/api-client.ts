import { APIRequestContext, APIResponse } from '@playwright/test';
import { getApiUrl } from '../config/environment';

/**
 * API Client for making HTTP requests
 * Supports GET, POST, PUT, DELETE, PATCH methods
 */
export class ApiClient {
  private request: APIRequestContext;
  private baseUrl: string;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.baseUrl = getApiUrl();
  }

  /**
   * Make GET request
   */
  async get(endpoint: string, options?: RequestOptions): Promise<APIResponse> {
    return await this.request.get(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(options?.headers),
      ...options,
    });
  }

  /**
   * Make POST request
   */
  async post(endpoint: string, data?: any, options?: RequestOptions): Promise<APIResponse> {
    return await this.request.post(`${this.baseUrl}${endpoint}`, {
      data,
      headers: this.getHeaders(options?.headers),
      ...options,
    });
  }

  /**
   * Make PUT request
   */
  async put(endpoint: string, data?: any, options?: RequestOptions): Promise<APIResponse> {
    return await this.request.put(`${this.baseUrl}${endpoint}`, {
      data,
      headers: this.getHeaders(options?.headers),
      ...options,
    });
  }

  /**
   * Make DELETE request
   */
  async delete(endpoint: string, options?: RequestOptions): Promise<APIResponse> {
    return await this.request.delete(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(options?.headers),
      ...options,
    });
  }

  /**
   * Make PATCH request
   */
  async patch(endpoint: string, data?: any, options?: RequestOptions): Promise<APIResponse> {
    return await this.request.patch(`${this.baseUrl}${endpoint}`, {
      data,
      headers: this.getHeaders(options?.headers),
      ...options,
    });
  }

  /**
   * Get default headers
   */
  private getHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    return { ...defaultHeaders, ...customHeaders };
  }
}

interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string>;
  timeout?: number;
}
