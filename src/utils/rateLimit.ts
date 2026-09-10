const STORAGE_KEY = 'portfolio_contact_rate_limit';
const MAX_ATTEMPTS = 3;
const COOLDOWN_MS = 60 * 60 * 1000;

interface RateLimitData {
  attempts: number[];
}

export const checkRateLimit = (): { allowed: boolean; remainingMinutes: number; remainingAttempts: number } => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const now = Date.now();

    if (!raw) {
      return { allowed: true, remainingMinutes: 0, remainingAttempts: MAX_ATTEMPTS };
    }

    const data: RateLimitData = JSON.parse(raw);
    const validAttempts = (data.attempts || []).filter((time) => now - time < COOLDOWN_MS);

    if (validAttempts.length >= MAX_ATTEMPTS) {
      const oldestAttempt = Math.min(...validAttempts);
      const remainingMs = COOLDOWN_MS - (now - oldestAttempt);
      const remainingMinutes = Math.max(1, Math.ceil(remainingMs / (60 * 1000)));

      return {
        allowed: false,
        remainingMinutes,
        remainingAttempts: 0,
      };
    }

    return {
      allowed: true,
      remainingMinutes: 0,
      remainingAttempts: MAX_ATTEMPTS - validAttempts.length,
    };
  } catch {
    return { allowed: true, remainingMinutes: 0, remainingAttempts: MAX_ATTEMPTS };
  }
};

export const recordSubmissionAttempt = (): void => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const now = Date.now();
    const data: RateLimitData = raw ? JSON.parse(raw) : { attempts: [] };
    const validAttempts = (data.attempts || []).filter((time) => now - time < COOLDOWN_MS);

    validAttempts.push(now);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ attempts: validAttempts }));
  } catch {
  }
};
