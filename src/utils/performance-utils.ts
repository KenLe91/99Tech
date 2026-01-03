import { Page } from '@playwright/test';

/**
 * Performance metrics interface
 */
export interface PerformanceMetrics {
  loadTime: number;
  domContentLoaded: number;
  firstPaint: number;
  firstContentfulPaint: number;
  timeToInteractive: number;
}

/**
 * Performance utilities for measuring page performance
 */
export class PerformanceUtils {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Measure page load performance metrics
   */
  async measurePageLoad(): Promise<PerformanceMetrics> {
    const metrics = await this.page.evaluate(() => {
      // Type assertion to bypass strict typing in browser context
      const perf = performance as any;
      const navigation = perf.getEntriesByType('navigation')[0] as any;
      const paint = perf.getEntriesByType('paint') as any[];
      
      const firstPaint = paint.find((entry: any) => entry.name === 'first-paint');
      const firstContentfulPaint = paint.find((entry: any) => entry.name === 'first-contentful-paint');

      return {
        loadTime: navigation.loadEventEnd - navigation.fetchStart,
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.fetchStart,
        firstPaint: firstPaint ? firstPaint.startTime : 0,
        firstContentfulPaint: firstContentfulPaint ? firstContentfulPaint.startTime : 0,
        timeToInteractive: navigation.domInteractive - navigation.fetchStart,
      };
    });

    return metrics;
  }

  /**
   * Wait for page to be fully loaded and measure performance
   */
  async waitAndMeasure(url: string): Promise<PerformanceMetrics> {
    await this.page.goto(url, { waitUntil: 'networkidle' });
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(1000);
    return await this.measurePageLoad();
  }
}
