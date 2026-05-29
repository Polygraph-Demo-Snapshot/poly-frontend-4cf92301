import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './app';
import { getAppTitle } from './api/app-title';

vi.mock('@polydemo/products', () => ({
  ProductDetailPage: () => <div data-testid="product-detail-page" />,
  ProductGrid: () => <div data-testid="product-grid" />,
}));

vi.mock('./api/app-title', () => ({
  getAppTitle: vi.fn(),
}));

const mockGetAppTitle = vi.mocked(getAppTitle);

describe('App', () => {
  afterEach(() => {
    vi.clearAllMocks();
    document.title = '';
    window.history.pushState({}, '', '/');
  });

  it('uses the app title returned by the API', async () => {
    mockGetAppTitle.mockResolvedValueOnce('PolyShop API');

    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('navbar-title').textContent).toBe(
        'PolyShop API'
      );
    });

    expect(
      screen.getByText('© 2026 PolyShop API. All rights reserved.')
    ).toBeTruthy();
    expect(document.title).toBe('PolyShop API');
  });

  it('keeps the fallback title when fetching the app title fails', async () => {
    mockGetAppTitle.mockRejectedValueOnce(new Error('Network error'));

    render(<App />);

    await waitFor(() => {
      expect(mockGetAppTitle).toHaveBeenCalledTimes(1);
    });

    expect(screen.getByTestId('navbar-title').textContent).toBe('PolyShopping');
    expect(
      screen.getByText('© 2026 PolyShopping. All rights reserved.')
    ).toBeTruthy();
    expect(document.title).toBe('PolyShopping');
  });
});
