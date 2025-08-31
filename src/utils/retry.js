// Simple exponential backoff with jitter
export async function withRetry(taskFn, {
  retries = 3,
  baseDelayMs = 1000,
  maxDelayMs = 8000,
  logger = console,
  label = "request",
  shouldRetry = defaultShouldRetry,
} = {}) {
  let attempt = 0;
  let lastErr;

  while (attempt <= retries) {
    try {
      return await taskFn();
    } catch (err) {
      lastErr = err;
      const retryable = shouldRetry(err);
      if (!retryable || attempt === retries) break;

      const delay = Math.min(baseDelayMs * Math.pow(2, attempt), maxDelayMs);
      const jitter = Math.random() * 250; // small jitter
      logger.warn?.(
        `[retry] ${label} failed (attempt ${attempt + 1}/${retries + 1}): ${err.message}. Retrying in ${Math.round(delay + jitter)}ms`
      );
      await sleep(delay + jitter);
      attempt += 1;
    }
  }

  // Surface original error after exhausted retries
  throw lastErr;
}

function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

// Retry on network errors, timeouts, 408/425/429, and 5xx.
// Avoid retrying on most 4xx (e.g., 400/401/403/404/422).
export function defaultShouldRetry(err) {
  // Axios timeout uses code ECONNABORTED
  const code = err?.code;
  if (code && ["ECONNRESET", "ECONNABORTED", "ETIMEDOUT", "EAI_AGAIN"].includes(code)) return true;

  const status = err?.response?.status;
  if (!status) {
    // No response => likely a network error -> retry
    return true;
  }
  if (status === 408 || status === 425 || status === 429) return true;
  if (status >= 500 && status <= 599) return true;

  return false;
}
