import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { RegularPackagesSection } from './RegularPackagesSection';
import { MenuDraftProvider } from './MenuDraft';

describe('Catering catalog', () => {
  beforeEach(() => localStorage.clear());
  const renderCatalog = () => render(<MenuDraftProvider><RegularPackagesSection /></MenuDraftProvider>);
  it('keeps every dish, inclusion and image available', () => {
    renderCatalog();
    expect(screen.getByTestId('custom-menu-categories').querySelectorAll('article')).toHaveLength(30);
    expect(screen.getByTestId('regular-inclusions-grid').querySelectorAll('li')).toHaveLength(8);
    expect(screen.getAllByRole('button', { name: /Open larger image/ })).toHaveLength(30);
    expect(screen.getByRole('link', { name: /Discuss Your Menu/ })).toHaveAttribute('href', 'https://www.facebook.com/share/1EnpK8EnM1/');
  });
  it('filters by category and search, with a recoverable empty state', async () => {
    const user = userEvent.setup();
    renderCatalog();
    await user.click(screen.getByRole('combobox', { name: 'Category' }));
    await user.click(screen.getByRole('option', { name: 'Beef', exact: true }));
    expect(screen.getByTestId('custom-menu-categories').querySelectorAll('article')).toHaveLength(4);
    await user.type(screen.getByLabelText('Find a dish'), 'caldereta');
    expect(screen.getAllByRole('button', { name: /^Save / })).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Save Beef Caldereta' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('Find a dish'), 'zzz');
    expect(screen.getByText('No dishes found')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getAllByRole('button', { name: /^Save / })).toHaveLength(30);
  });
  it('replaces a catering preference within its category and composes an inquiry', async () => {
    const user = userEvent.setup();
    renderCatalog();
    await user.click(screen.getByRole('button', { name: 'Save Beef Caldereta' }));
    await user.click(screen.getByRole('button', { name: 'Save Roast Beef' }));
    expect(screen.getByText('1 dish saved')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save Beef Caldereta' })).toHaveAttribute('aria-pressed', 'false');
    await user.click(screen.getByRole('button', { name: /Review menu/ }));
    const dialog = screen.getByRole('dialog', { name: 'Your menu draft' });
    expect(within(dialog).queryByText('Beef Caldereta')).not.toBeInTheDocument();
    await user.type(within(dialog).getByLabelText('Location'), 'Quezon City');
    const inquiry = within(dialog).getByLabelText('Your inquiry') as HTMLTextAreaElement;
    expect(inquiry.value).toContain('Roast Beef');
    expect(inquiry.value).toContain('Location: Quezon City');
    await user.click(within(dialog).getByRole('button', { name: 'Copy inquiry' }));
    expect(await navigator.clipboard.readText()).toContain('Roast Beef');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('button', { name: /Review menu/ })).toHaveFocus());
    expect(JSON.parse(localStorage.getItem('yhans-menu-draft-v1')!)).toEqual([expect.objectContaining({ name: 'Roast Beef' })]);
  });
  it('recovers from invalid saved data', () => {
    localStorage.setItem('yhans-menu-draft-v1', 'broken-json');
    renderCatalog();
    expect(screen.queryByRole('button', { name: /Review menu/ })).not.toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Save / })).toHaveLength(30);
  });
});
