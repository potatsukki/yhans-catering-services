import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { RegularPackagesSection } from './RegularPackagesSection';
import { MenuDraftProvider } from './MenuDraft';

describe('Catering catalog', () => {
  beforeEach(() => localStorage.clear());
  const renderCatalog = () =>
    render(
      <MemoryRouter initialEntries={['/packages']}><MenuDraftProvider>
        <RegularPackagesSection />
      </MenuDraftProvider></MemoryRouter>,
    );
  it('keeps every dish, inclusion and image available', () => {
    renderCatalog();
    expect(
      screen.getByTestId('custom-menu-categories').querySelectorAll('article'),
    ).toHaveLength(30);
    expect(
      screen.getByTestId('regular-inclusions-grid').querySelectorAll('li'),
    ).toHaveLength(8);
    expect(
      screen.getAllByRole('button', { name: /Open larger image/ }),
    ).toHaveLength(30);
    expect(
      screen.getByRole('link', { name: /Discuss Your Menu/ }),
    ).toHaveAttribute('href', 'https://www.facebook.com/share/1EnpK8EnM1/');
  });
  it('filters by category and search, with a recoverable empty state', async () => {
    const user = userEvent.setup();
    renderCatalog();
    await user.click(screen.getByRole('combobox', { name: 'Category' }));
    await user.click(screen.getByRole('option', { name: 'Beef' }));
    expect(
      screen.getByTestId('custom-menu-categories').querySelectorAll('article'),
    ).toHaveLength(4);
    await user.type(screen.getByLabelText('Find a dish'), 'caldereta');
    expect(screen.getAllByRole('button', { name: /^Save / })).toHaveLength(1);
    expect(
      screen.getByRole('button', { name: 'Save Beef Caldereta' }),
    ).toBeInTheDocument();
    await user.type(screen.getByLabelText('Find a dish'), 'zzz');
    expect(screen.getByText('No dishes found')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getAllByRole('button', { name: /^Save / })).toHaveLength(30);
  });
  it('replaces a preference and copies an inquiry without requiring every category', async () => {
    const user = userEvent.setup();
    renderCatalog();
    await user.click(screen.getByRole('button', { name: 'Save Beef Caldereta' }));
    await user.click(screen.getByRole('button', { name: 'Replace Beef Caldereta with Roast Beef' }));
    expect(screen.getByText('1 choice saved')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Review menu/ }));
    const dialog = screen.getByRole('dialog', { name: 'Your menu inquiry' });
    expect(within(dialog).queryByText('Beef Caldereta')).not.toBeInTheDocument();
    await user.type(within(dialog).getByLabelText('Your name (required)'), 'Test Guest');
    await user.type(within(dialog).getByLabelText('Mobile number (required)'), '+639171234567');
    await user.click(within(dialog).getByRole('button', { name: 'Copy Event Details' }));
    expect(await navigator.clipboard.readText()).toContain('Roast Beef');
    expect(within(dialog).getByRole('link', { name: 'Open Email Draft' }).getAttribute('href')).toMatch(/^mailto:marianne03natanawan@gmail.com/);
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.getByRole('button', { name: /Review menu/ })).toHaveFocus());
    expect(JSON.parse(localStorage.getItem('yhans-menu-draft-v1') ?? 'null')).toHaveLength(1);
  });
  it('recovers from invalid saved data', () => {
    localStorage.setItem('yhans-menu-draft-v1', 'broken-json');
    renderCatalog();
    expect(
      screen.queryByRole('button', { name: /Review menu/ }),
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Save / })).toHaveLength(30);
  });

  it('keeps exactly one catering choice per category, including legacy saved data', async () => {
    localStorage.setItem(
      'yhans-menu-draft-v1',
      JSON.stringify([
        {
          id: 'beef-with-mushrooms',
          name: 'Beef with Mushrooms',
          category: 'Beef',
          service: 'Catering',
        },
        {
          id: 'beef-caldereta',
          name: 'Beef Caldereta',
          category: 'beef',
          service: 'Catering',
        },
      ]),
    );
    const user = userEvent.setup();
    renderCatalog();
    expect(screen.getByText('1 choice saved')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Remove Beef Caldereta' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('button', { name: 'Replace Beef Caldereta with Beef with Mushrooms' }),
    ).toHaveAttribute('aria-pressed', 'false');

    for (const name of [
      'Chicken Pochero',
      'Menudo',
      'Chop Suey',
      'Spaghetti',
      'Coffee Jelly',
    ]) {
      await user.click(screen.getByRole('button', { name: `Save ${name}` }));
    }
    expect(screen.getByText('6 choices saved')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Replace Beef Caldereta with Roast Beef' }));
    expect(screen.getByText('6 choices saved')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Replace Roast Beef with Beef Caldereta' }),
    ).toHaveAttribute('aria-pressed', 'false');
    expect(
      screen.getByRole('button', { name: 'Remove Roast Beef' }),
    ).toHaveAttribute('aria-pressed', 'true');
    for (const name of [
      'Chicken Pochero',
      'Menudo',
      'Chop Suey',
      'Spaghetti',
      'Coffee Jelly',
    ]) {
      expect(
        screen.getByRole('button', { name: `Remove ${name}` }),
      ).toHaveAttribute('aria-pressed', 'true');
    }
  });
});
