/**
 * Environment configuration
 * Supports multiple environments: dev, staging, production
 */
export interface EnvironmentConfig {
  baseUrl: string;
  apiUrl: string;
  timeout: number;
  retries: number;
  workers: number;
  headless: boolean;
  slowMo: number;
  viewport: {
    width: number;
    height: number;
  };
}

const environments: Record<string, EnvironmentConfig> = {
  dev: {
    baseUrl: 'https://www.demoblaze.com',
    apiUrl: 'https://api.demoblaze.com',
    timeout: 30000,
    retries: 0,
    workers: 2,
    headless: false,
    slowMo: 0,
    viewport: {
      width: 1920,
      height: 1080,
    },
  },
  staging: {
    baseUrl: 'https://www.demoblaze.com',
    apiUrl: 'https://api.demoblaze.com',
    timeout: 30000,
    retries: 1,
    workers: 4,
    headless: true,
    slowMo: 0,
    viewport: {
      width: 1920,
      height: 1080,
    },
  },
  production: {
    baseUrl: 'https://www.demoblaze.com',
    apiUrl: 'https://api.demoblaze.com',
    timeout: 60000,
    retries: 2,
    workers: process.env.CI ? 1 : 4,
    headless: true,
    slowMo: 0,
    viewport: {
      width: 1920,
      height: 1080,
    },
  },
};

/**
 * Get current environment from process.env or default to 'dev'
 */
export function getEnvironment(): string {
  return process.env.ENV || process.env.NODE_ENV || 'dev';
}

/**
 * Get environment configuration
 */
export function getConfig(): EnvironmentConfig {
  const env = getEnvironment();
  return environments[env] || environments.dev;
}

/**
 * Get base URL for the current environment
 */
export function getBaseUrl(): string {
  return getConfig().baseUrl;
}

/**
 * Get API URL for the current environment
 */
export function getApiUrl(): string {
  return getConfig().apiUrl;
}

/**
 * Get timeout for the current environment
 */
export function getTimeout(): number {
  return getConfig().timeout;
}
