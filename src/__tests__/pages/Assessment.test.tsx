import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Assessment from '../../pages/Assessment';

describe('Assessment Component', () => {
    it('renders Assessment page correctly', () => {
        render(<Assessment />);
        const heading = screen.getByText(/vulnerability assessment/i);
        expect(heading).toBeInTheDocument();
    });

    it('checks if new assessment card is present', () => {
        render(<Assessment />);
        const cardTitle = screen.getByText(/new assessment/i);
        expect(cardTitle).toBeInTheDocument();
    });

    it('shows start assessment button', () => {
        render(<Assessment />);
        const startButton = screen.getByRole('button', { name: /start assessment/i });
        expect(startButton).toBeInTheDocument();
    });
});