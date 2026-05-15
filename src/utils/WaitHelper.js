class WaitHelper {
  constructor(page) {
    this.page = page;
  }

  async waitForNetworkIdle(timeout = 5000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  async waitForURL(urlPattern, timeout = 30_000) {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  async waitForResponse(urlPattern, timeout = 30_000) {
    return this.page.waitForResponse(urlPattern, { timeout });
  }

  async retryAction(action, maxRetries = 3, delayMs = 1000) {
    let lastError;
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        return await action();
      } catch (error) {
        lastError = error;
        if (attempt < maxRetries - 1) {
          await this.page.waitForTimeout(delayMs);
        }
      }
    }
    throw lastError;
  }
}

module.exports = { WaitHelper };
