import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { TESTIMONIALS } from '../data/testimonials';
import { HomePage } from './HomePage';

describe('HomePage', () => {
  const renderHome = () => render(<MemoryRouter><HomePage /></MemoryRouter>);
  it('connects the celebration story to menus and the actual inquiry flow', () => {
    renderHome();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const hero = screen.getByTestId('home-hero');
    expect(within(hero).getByRole('heading', { level: 1 })).toHaveTextContent('Catering & food trays');
    expect(within(hero).getByRole('link', { name: 'Explore catering menus' })).toHaveAttribute('href', '/packages#regular-packages');
    expect(within(hero).getByRole('link', { name: 'Browse food trays' })).toHaveAttribute('href', '/packages#food-trays');
    expect(screen.getByRole('link', { name: 'View All Events' })).toHaveAttribute('href', '/events');
    expect(screen.getByRole('link', { name: 'Full Catering' })).toHaveAttribute('href', '/services/full-service-catering');
    expect(screen.getByRole('link', { name: 'Food Trays' })).toHaveAttribute('href', '/services/food-trays');
  });
  it('retains approved feedback and distinguishes inquiry from a reserved date', () => {
    renderHome();
    TESTIMONIALS.forEach(testimonial => {
      expect(screen.getByText(testimonial.name)).toBeInTheDocument();
      expect(screen.getByText('“' + testimonial.message + '”')).toBeInTheDocument();
    });
    expect(screen.getByText(/down payment in your contract/)).toBeInTheDocument();
    expect(screen.queryByText(/award-winning|five stars|most popular/i)).not.toBeInTheDocument();
  });
});
