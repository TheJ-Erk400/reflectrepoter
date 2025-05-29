import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import RiskDashboard from '../../pages/RiskDashboard';

describe('RiskDashboard Component', () => {
    it('renders Risk Dashboard heading', () => {
        render(<RiskDashboard />);
        const heading = screen.getByText(/risk dashboard/i);
        expect(heading).toBeInTheDocument();
    });

    it('displays risk metrics', () => {
        render(<RiskDashboard />);
        expect(screen.getByText('Total Risks')).toBeInTheDocument();
        expect(screen.getByText('Critical Issues')).toBeInTheDocument();
        expect(screen.getByText('24')).toBeInTheDocument(); // Total Risks count
        expect(screen.getByText('3')).toBeInTheDocument(); // Critical Issues count
    });

    it('shows key statistics', () => {
        render(<RiskDashboard />);
        expect(screen.getByText('76%')).toBeInTheDocument(); // Risk Score
        expect(screen.getByText('12')).toBeInTheDocument(); // Resolved count
    });
});