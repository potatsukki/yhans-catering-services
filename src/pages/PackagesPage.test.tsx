import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';

import { PackagesPage } from './PackagesPage';

describe('PackagesPage', () => {
  beforeEach(() => localStorage.clear());

  function renderPackages(hash = '') {
    return render(
      <MemoryRouter initialEntries={['/packages' + hash]}>
        <PackagesPage />
      </MemoryRouter>,
    );
  }

  it('shows only Catering by default and switches panels using keyboard tabs', async () => {
    const user = userEvent.setup();
    renderPackages();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('tab', { name: 'Catering', selected: true })).toBeInTheDocument();
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Build a menu to remember' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Grazing Table' })).not.toBeInTheDocument();
    screen.getByRole('tab', { name: 'Catering' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Grazing Table', selected: true })).toHaveFocus();
    expect(screen.getByRole('heading', { name: 'Grazing Table' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Build a menu to remember' })).not.toBeInTheDocument();
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Event Extras', selected: true })).toHaveFocus();
    await user.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: 'Catering', selected: true })).toHaveFocus();
  });

  it('restores an in-progress inquiry after a refresh', async () => {
    const user = userEvent.setup();
    const firstVisit = renderPackages('#packed-meals');
    await user.click(
      screen.getByRole('button', { name: 'Save Longganisa, Egg & Rice' }),
    );
    await user.type(
      screen.getByLabelText('Quantity for Longganisa, Egg & Rice'),
      '24',
    );
    await user.click(screen.getByRole('button', { name: /Review menu/ }));
    const draft = screen.getByRole('dialog', { name: 'Your menu draft' });
    await user.type(within(draft).getByLabelText('Full name'), 'Sean Camara');
    await user.type(
      within(draft).getByLabelText(/Mobile number/),
      '09171234567',
    );
    await user.type(
      within(draft).getByLabelText('Exact venue location'),
      'West Fairview, Quezon City',
    );

    firstVisit.unmount();
    renderPackages('#packed-meals');

    const restoredDraft = screen.getByRole('dialog', {
      name: 'Your menu draft',
    });
    expect(within(restoredDraft).getByLabelText('Full name')).toHaveValue(
      'Sean Camara',
    );
    expect(within(restoredDraft).getByLabelText(/Mobile number/)).toHaveValue(
      '09171234567',
    );
    expect(
      within(restoredDraft).getByLabelText('Exact venue location'),
    ).toHaveValue('West Fairview, Quezon City');
    expect(
      within(restoredDraft).getByText('Quantity: 24'),
    ).toBeInTheDocument();
  });

  it.each([
    ['#grazing-table', 'Grazing Table'],
    ['#packed-meals', 'Packed Meals'],
    ['#food-trays', 'Food Trays'],
    ['#additional-services', 'Event Extras'],
    ['#customization-note', 'Catering'],
    ['#unknown', 'Catering'],
  ])('opens the correct tab for %s', (hash, label) => {
    renderPackages(hash);
    expect(screen.getByRole('tab', { name: label, selected: true })).toBeInTheDocument();
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
  });

  it('renders the customizable menu and one unified grazing table offer', async () => {
    renderPackages();

    expect(screen.queryByText('₱30,000')).not.toBeInTheDocument();
    expect(screen.queryByText(/Good for 50 guests/)).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Package 0[1-3]/ })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Your Choices' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Included with Your Catering Menu' })).toBeInTheDocument();
    expect(screen.queryByText('Not selected yet')).not.toBeInTheDocument();
    expect(screen.getByText('₱600')).toBeInTheDocument();
    expect(screen.getByText('For 50 guests: ₱30,000.')).toBeInTheDocument();
    expect(screen.getByText('Waiters and waitresses')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('tab', { name: 'Grazing Table' }));
    const grazingTable = screen.getByRole('region', { name: 'Grazing Table' });
    expect(within(grazingTable).getByText(/Regular catering plus a complete grazing table setup/)).toBeInTheDocument();
    expect(within(grazingTable).getByText('Combined package price. For 50 guests: ₱50,000.')).toBeInTheDocument();
    expect(within(grazingTable).getAllByText('₱1,000')).toHaveLength(1);
    expect(grazingTable).toHaveTextContent('Minimum 50 guests');
    expect(within(grazingTable).getByText(/Total depends on confirmed guest count/)).toBeInTheDocument();
    expect(within(grazingTable).getByText(/Includes tables and chairs/)).toBeInTheDocument();
    expect(within(grazingTable).getByRole('img', { name: /Complete grazing table setup/ })).toHaveAttribute('loading', 'lazy');
    expect(within(grazingTable).getByTestId('grazing-table-inclusions').querySelectorAll('li')).toHaveLength(22);
    expect(within(grazingTable).getByText('Seasonal Fruits (Grapes, Watermelon, Oranges, and Strawberries)')).toBeInTheDocument();
    expect(within(grazingTable).getByText('Cheese Selection (Camembert Cheese, Brie Cheese, and Regular Cheese)')).toBeInTheDocument();
    const selectGrazingTable = within(grazingTable).getByRole('button', {
      name: 'Select Catering + Grazing Table',
    });
    await userEvent.click(selectGrazingTable);
    expect(
      within(grazingTable).getByRole('button', {
        name: 'Grazing Table selected',
        pressed: true,
      }),
    ).toBeInTheDocument();
    expect(
      within(grazingTable).getByText(
        'Your Catering rate is now ₱1,000 per guest.',
      ),
    ).toBeInTheDocument();
    expect(
      within(grazingTable).getByRole('link', { name: /Ask a question/ }),
    ).toHaveAttribute('href', 'https://www.facebook.com/share/1EnpK8EnM1/');
    await userEvent.click(screen.getByRole('tab', { name: 'Catering' }));
    for (const name of [
      'Beef Caldereta',
      'Chicken Pochero',
      'Menudo',
      'Chop Suey',
      'Spaghetti',
      'Coffee Jelly',
    ]) {
      await userEvent.click(
        screen.getByRole('button', { name: `Save ${name}` }),
      );
    }
    await userEvent.click(screen.getByRole('button', { name: /Review menu/ }));
    const combinedInquiry = screen.getByRole('dialog', {
      name: 'Your menu draft',
    });
    await userEvent.type(
      within(combinedInquiry).getByLabelText('Number of guests'),
      '50',
    );
    expect(
      (
        within(combinedInquiry).getByLabelText(
          'Your inquiry',
        ) as HTMLTextAreaElement
      ).value,
    ).toContain('Calculated Catering total: ₱50,000 (50 guests × ₱1,000)');
    ['Package A', 'Package B', 'Package C', 'Package D', 'Fish with Creamy Sauce'].forEach((text) => {
      expect(screen.queryByText(text)).not.toBeInTheDocument();
    });
  });

  it('collects packed-meal quantities beside each choice and keeps review read-only', async () => {
    const user = userEvent.setup();
    renderPackages('#packed-meals');
    await user.click(
      screen.getByRole('button', { name: 'Save Longganisa, Egg & Rice' }),
    );
    const mealQuantity = screen.getByLabelText(
      'Quantity for Longganisa, Egg & Rice',
    );
    expect(mealQuantity).toBeRequired();
    expect(mealQuantity).not.toHaveAttribute('min');
    expect(screen.getByText('Required')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Review menu/ }));
    const dialog = screen.getByRole('dialog', { name: 'Your menu draft' });
    expect(
      within(dialog).queryByLabelText('Guests / meal quantity'),
    ).not.toBeInTheDocument();
    expect(
      within(dialog).queryByLabelText('Quantity for Longganisa, Egg & Rice'),
    ).not.toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: 'Copy inquiry' }));
    expect(within(dialog).getByText('Enter your full name.')).toBeInTheDocument();
    expect(within(dialog).getByText('Enter your mobile number.')).toBeInTheDocument();
    expect(within(dialog).getByText('Select the event date.')).toBeInTheDocument();
    expect(
      within(dialog).getByText('Enter the exact venue location.'),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText(
        'Close this review and add a quantity beside every selected Packed Meal.',
      ),
    ).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: 'Close menu draft' }));
    await user.type(mealQuantity, '7');
    await user.click(screen.getByRole('button', { name: /Review menu/ }));
    const updatedDialog = screen.getByRole('dialog', { name: 'Your menu draft' });
    expect(
      within(updatedDialog).queryByText(
        'Close this review and add a quantity beside every selected Packed Meal.',
      ),
    ).not.toBeInTheDocument();
    expect(within(updatedDialog).getByText('Quantity: 7')).toBeInTheDocument();
    expect(
      (within(updatedDialog).getByLabelText('Your inquiry') as HTMLTextAreaElement)
        .value,
    ).toContain('Longganisa, Egg & Rice — 7 pieces');
  });

  it('renders packed meals, food-tray inquiry, partner services, and customization rules', async () => {
    renderPackages();

    await userEvent.click(screen.getByRole('tab', { name: 'Packed Meals' }));
    const packedMeals = screen.getByRole('region', { name: 'Packed Meals' });
    expect(within(packedMeals).getByRole('heading', { name: 'Breakfast Food Packs' })).toBeInTheDocument();
    [
      'Hotdog, Egg & Rice',
      'Corned Beef, Egg & Rice',
      'Longganisa, Egg & Rice',
      'Chicken Adobo, Egg & Rice',
      'Tocino, Egg & Rice',
      'Ham, Egg & Rice',
    ].forEach((option) => expect(within(packedMeals).getByText(option)).toBeInTheDocument());
    expect(within(packedMeals).getByTestId('breakfast-meal-grid').querySelectorAll('li')).toHaveLength(6);
    expect(within(packedMeals).getByRole('heading', { name: 'Lunch & Dinner Food Packs' })).toBeInTheDocument();
    expect(within(packedMeals).getByText('All lunch and dinner food packs include rice and vegetables.')).toBeInTheDocument();
    expect(within(packedMeals).getByTestId('packed-meal-grid').querySelectorAll('li')).toHaveLength(11);
    expect(within(packedMeals).getByText('Menudo').closest('li')).toHaveTextContent('Best Seller');
    expect(within(packedMeals).queryByTestId('packed-meal-placeholder')).not.toBeInTheDocument();
    expect(within(packedMeals).queryByText(/Photo coming soon/i)).not.toBeInTheDocument();
    expect(within(packedMeals).getAllByRole('img')).toHaveLength(1);
    expect(within(packedMeals).getByRole('img', { name: /Prepared packed meals with fried chicken/ })).toBeInTheDocument();
    expect(packedMeals).not.toHaveTextContent(/₱250|₱300|per pack/);
    expect(within(packedMeals).getByText('Request a packed-meal quotation')).toBeInTheDocument();
    expect(within(packedMeals).getByText(/Final pricing depends/)).toBeInTheDocument();
    expect(within(packedMeals).getByText(/for offices, call center accounts/)).toBeInTheDocument();
    expect(packedMeals).not.toHaveTextContent(/minimum 10/i);
    expect(within(packedMeals).getAllByRole('link', { name: /Ask About Packed Meals/ })).toHaveLength(1);
    within(packedMeals).getAllByRole('link', { name: /Ask About Packed Meals/ }).forEach((link) => {
      expect(link).toHaveAttribute('href', 'https://www.facebook.com/share/1EnpK8EnM1/');
    });
    expect(within(packedMeals).queryByText('Menu options available upon request.')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('tab', { name: 'Food Trays' }));
    const foodTrays = screen.getByRole('region', { name: 'Food Trays' });
    expect(within(foodTrays).getByText(/Choose individual food trays for parties/)).toBeInTheDocument();
    expect(
      within(foodTrays).getAllByText((_, element) =>
        element?.textContent === 'Each tray is good for a minimum of 25 guests.',
      ),
    ).not.toHaveLength(0);
    expect(within(foodTrays).getByText('Prices vary depending on the selected dish and quantity.')).toBeInTheDocument();
    const foodTrayCatalog = within(foodTrays).getByTestId('food-tray-catalog');
    expect(foodTrayCatalog.querySelectorAll('article')).toHaveLength(39);
    expect(foodTrayCatalog.querySelectorAll('[data-testid^="food-tray-category-"]')).toHaveLength(7);
    expect(foodTrayCatalog.querySelectorAll('[data-testid="food-tray-placeholder"]')).toHaveLength(0);
    expect(foodTrayCatalog.querySelectorAll('img')).toHaveLength(39);
    expect(within(foodTrays).queryByText('Price upon inquiry')).not.toBeInTheDocument();
    expect(within(foodTrays).queryByText('Good for at least 25 guests')).not.toBeInTheDocument();
    ['Beef', 'Pork', 'Chicken', 'Vegetables', 'Pasta & Noodles', 'Fish & Seafood', 'Desserts'].forEach((category) => {
      expect(
        within(foodTrays).getByRole('heading', { name: category, exact: true }),
      ).toBeInTheDocument();
    });
    expect(within(foodTrays).getAllByText('4 dishes')).toHaveLength(2);
    expect(within(foodTrays).getAllByText('5 dishes')).toHaveLength(2);
    expect(within(foodTrays).getAllByText('9 dishes')).toHaveLength(2);
    expect(within(foodTrays).getByText('3 dishes')).toBeInTheDocument();
    expect(within(foodTrays).getByText('Menudo').closest('article')).toHaveTextContent('Best Seller');
    expect(within(foodTrays).getByRole('link', { name: /Ask for Food Tray Prices/ })).toHaveAttribute(
      'href',
      'https://www.facebook.com/share/1EnpK8EnM1/',
    );

    expect(within(foodTrays).queryByRole('radio')).not.toBeInTheDocument();
    expect(within(foodTrays).queryByRole('checkbox')).not.toBeInTheDocument();
    expect(within(foodTrays).queryByText(/₱/)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('tab', { name: 'Event Extras' }));
    expect(screen.getAllByText(/arranged through trusted partners/i).length).toBe(1);
    await userEvent.click(screen.getByRole('tab', { name: 'Catering' }));
    expect(screen.getByText(/Premium substitutions, additional dishes/)).toBeInTheDocument();
  });
});
