import { renderHook } from '@testing-library/react';
import { useIsMobile } from '../../hooks/use-mobile';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('useMobile', () => {
    beforeEach(() => {
        // Reset window.matchMedia between tests
        window.matchMedia = vi.fn().mockImplementation(query => ({
            matches: false,
            media: query,
            onchange: null,
            addListener: vi.fn(),
            removeListener: vi.fn(),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        }));
    });

    it('should return false on desktop', () => {
        window.matchMedia = vi.fn().mockImplementation(query => ({
            matches: !query.includes('max-width'),
            media: query,
            onchange: null,
            addListener: vi.fn(),
            removeListener: vi.fn(),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        }));

        const { result } = renderHook(() => useIsMobile());
        expect(result.current).toBe(false);
    });

    it('should return true on mobile', () => {
        window.matchMedia = vi.fn().mockImplementation(query => ({
            matches: query.includes('only screen and (max-width: 768px)'),
            media: query,
            onchange: null,
            addListener: vi.fn(),
            removeListener: vi.fn(),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        }));

        const { result } = renderHook(() => useIsMobile());
        expect(result.current).toBe(true);
    });

    it('should handle edge cases', () => {
        // Additional edge case tests can be added here
    });
});