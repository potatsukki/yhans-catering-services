import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { RegularPackagesSection } from './RegularPackagesSection';
import { MenuDraftProvider } from './MenuDraft';

describe('Catering catalog', () => {
  beforeEach(() => localStorage.clear());
  const renderCatalog = () =>
    render(
      <MenuDraftProvider>
        <RegularPackagesSection />
      </MenuDraftProvider>,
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
    await user.click(screen.getByRole('option', { name: 'Beef', exact: true }));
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
  it('replaces a catering preference within its category and composes an inquiry', async () => {
    const user = userEvent.setup();
    renderCatalog();
    await user.click(
      screen.getByRole('button', { name: 'Save Beef Caldereta' }),
    );
    await user.click(screen.getByRole('button', { name: 'Save Roast Beef' }));
    expect(screen.getByText('1 choice saved')).toBeInTheDocument();
    expect(screen.getAllByText('1 of 6 Catering categories')).toHaveLength(1);
    expect(
      screen.getByRole('button', { name: 'Save Beef Caldereta' }),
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
    await user.click(screen.getByRole('button', { name: /Review menu/ }));
    const dialog = screen.getByRole('dialog', { name: 'Your menu draft' });
    expect(
      within(dialog).queryByText('Beef Caldereta'),
    ).not.toBeInTheDocument();
    await user.type(within(dialog).getByLabelText('Full name'), 'Sean Camara');
    const mobileNumber = within(dialog).getByLabelText(/Mobile number/);
    await user.type(mobileNumber, '09171234567');
    expect(mobileNumber).toHaveValue('09171234567');
    await user.clear(mobileNumber);
    await user.type(mobileNumber, '999');
    expect(mobileNumber).toHaveValue('');
    await user.type(mobileNumber, '09171234567');
    expect(mobileNumber).toHaveValue('09171234567');
    await user.type(mobileNumber, '999');
    expect(mobileNumber).toHaveValue('09171234567');
    await user.type(within(dialog).getByLabelText('Date'), '2026-09-25');
    await user.type(
      within(dialog).getByLabelText('Number of guests'),
      '50',
    );
    await user.type(
      within(dialog).getByLabelText('Exact venue location'),
      'Quezon City',
    );
    const inquiry = within(dialog).getByLabelText(
      'Your inquiry',
    ) as HTMLTextAreaElement;
    expect(inquiry.value).toContain('Roast Beef');
    expect(inquiry.value).toContain('Full name: Sean Camara');
    expect(inquiry.value).toContain('Mobile number: 09171234567');
    expect(inquiry.value).toContain('Exact venue location: Quezon City');
    expect(inquiry.value).toContain('CATERING PACKAGE & INCLUSIONS');
    expect(inquiry.value).toContain('Waiters and waitresses');
    expect(inquiry.value).toContain('Calculated Catering total: ₱30,000');
    const emailInquiry = within(dialog).getByRole('link', {
      name: 'Email inquiry',
    });
    const emailHref = emailInquiry.getAttribute('href')!;
    expect(emailHref.startsWith('mailto:camara.sean13@gmail.com?')).toBe(
      true,
    );
    const emailParameters = new URLSearchParams(emailHref.split('?')[1]);
    expect(emailParameters.get('subject')).toBe(
      "Catering inquiry from Yhan's website",
    );
    expect(emailParameters.get('body')).toContain('Full name: Sean Camara');
    expect(emailParameters.get('body')).toContain('Mobile number: 09171234567');
    expect(emailParameters.get('body')).toContain(
      'Exact venue location: Quezon City',
    );
    await user.click(
      within(dialog).getByRole('button', { name: 'Copy inquiry' }),
    );
    expect(await navigator.clipboard.readText()).toContain('Roast Beef');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await waitFor(() =>
      expect(screen.getByRole('button', { name: /Review menu/ })).toHaveFocus(),
    );
    const savedDraft = JSON.parse(
      localStorage.getItem('yhans-menu-draft-v1')!,
    );
    expect(savedDraft).toHaveLength(6);
    expect(savedDraft).toEqual(
      expect.arrayContaining([expect.objectContaining({ name: 'Roast Beef' })]),
    );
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
      screen.getByRole('button', { name: 'Save Beef with Mushrooms' }),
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
    expect(screen.getAllByText('6 of 6 Catering categories')).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Save Roast Beef' }));
    expect(screen.getByText('6 choices saved')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Save Beef Caldereta' }),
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
