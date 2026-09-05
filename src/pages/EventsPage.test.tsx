import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { EventsPage } from './EventsPage';

describe('EventsPage', () => {
  const renderEvents = () => render(<MemoryRouter><EventsPage /></MemoryRouter>);
  it('shows six captioned photos and loads all 37 without losing previous photos', async () => {
    const user = userEvent.setup();
    renderEvents();
    expect(screen.getByRole('heading', { level: 1, name: 'Around the celebration table.' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Open larger image/ })).toHaveLength(6);
    expect(screen.getByRole('heading', { name: 'Christmas Dinner Celebration' })).toBeInTheDocument();
    for(let i = 0; i < 6; i++) await user.click(screen.getByRole('button', { name: 'Show more photos' }));
    expect(screen.getAllByRole('button', { name: /Open larger image/ })).toHaveLength(37);
    expect(screen.queryByRole('button', { name: 'Show more photos' })).not.toBeInTheDocument();
  });
  it('filters the gallery to the selected event category', async () => {
    const user = userEvent.setup();
    renderEvents();
    const select = screen.getByLabelText('Explore by category');
    await user.click(select);
    await user.click(screen.getByRole('option', { name: 'Birthdays', exact: true }));
    const cards = screen.getByTestId('events-gallery-grid').querySelectorAll('article');
    expect(cards.length).toBeGreaterThan(0);
    cards.forEach(card => expect(card).toHaveTextContent('Birthdays'));
    await user.click(select);
    await user.click(screen.getByRole('option', { name: 'All photos', exact: true }));
    expect(screen.getByText('Showing 6 of 37 photos')).toBeInTheDocument();
  });
  it('supports adjacent photos, keyboard dismissal and restored focus', async () => {
    const user = userEvent.setup();
    renderEvents();
    const trigger = screen.getByRole('button', { name: 'Open larger image of Balik Eskwela Recognition Program' });
    await user.click(trigger);
    let dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('button', { name: 'Previous photo' })).toBeDisabled();
    expect(within(dialog).getByText('1 of 37')).toBeInTheDocument();
    await user.keyboard('{ArrowRight}');
    dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('2 of 37')).toBeInTheDocument();
    expect(within(dialog).getByRole('img')).toHaveAttribute('src', expect.stringContaining('1448.webp'));
    await user.keyboard('{ArrowLeft}{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
