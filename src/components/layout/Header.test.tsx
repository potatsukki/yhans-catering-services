import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('offers direct links to every main page and the confirmed inquiry action', () => {
    render(<MemoryRouter><Header /></MemoryRouter>);
    for(const [name,href] of [['Home','/'],['Menu','/packages'],['Events','/events'],['About & Contact','/about-contact']]) expect(screen.getByRole('link', {name,exact:true})).toHaveAttribute('href',href);
    expect(screen.getByRole('link',{name:/Inquire on Facebook/})).toHaveAttribute('href','https://www.facebook.com/share/1EnpK8EnM1/');
  });
  it('marks the active route and keeps the brand and mobile menu accessible', () => {
    render(<MemoryRouter initialEntries={['/packages']}><Header /></MemoryRouter>);
    expect(screen.getByRole('link',{name:'Menu',exact:true})).toHaveAttribute('aria-current','page');
    expect(screen.getByRole('link',{name:'Home',exact:true})).not.toHaveAttribute('aria-current','page');
    expect(screen.getByRole('img',{name:/Yhan's Catering Services logo/})).toHaveAttribute('alt');
    expect(screen.getByRole('link',{name:/Inquire on Facebook/})).toHaveClass('min-h-11');
  });
});
