import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getAppTitle } from './app-title';

describe('getAppTitle', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches and returns the app title', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve('PolyShopping'),
    } as Response);

    await expect(getAppTitle()).resolves.toBe('PolyShopping');
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/app-title')
    );
  });

  it('throws when the request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    await expect(getAppTitle()).rejects.toThrow('Failed to fetch app title');
  });

  it('throws when the response is not a string', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ title: 'PolyShopping' }),
    } as Response);

    await expect(getAppTitle()).rejects.toThrow('Invalid app title response');
  });
});
