export const SERVICE_PAGES = [
  {
    slug: 'full-service-catering',
    name: 'Full-service catering',
    heading: 'Full-service catering in Quezon City',
    title: 'Full-Service Catering in Quezon City',
    description: 'Plan a Filipino buffet for 50–600 guests with Yhan’s in Fairview, Quezon City. See the menu, buffet setup, tables, chairs, and service inclusions.',
    image: 'fullCatering',
    tab: 'regular-packages',
    menuLabel: 'Browse catering dishes',
    sections: [
      { title: 'What comes with full-service catering?', text: 'Yhan’s provides the buffet setup, tables, chairs, waiters and waitresses. The shared menu inclusions are rice, soup, a salad bar, one dessert and iced tea.' },
      { title: 'How do I choose dishes for the buffet?', text: 'Browse the menu by category and save one preference in each. Beef, chicken, pork, vegetable, pasta and noodle, and dessert choices are listed with photos. Discuss substitutions and special requests with the team.' },
      { title: 'What should I share when planning an event?', text: 'Start with the occasion, estimated guest count, date and venue. Yhan’s caters events for 50–600 guests, including birthdays, weddings, school functions and company gatherings. The team confirms availability and arrangements directly.' },
    ],
  },
  {
    slug: 'grazing-tables',
    name: 'Grazing tables',
    heading: 'Catering with a grazing table',
    title: 'Grazing Table Catering in Quezon City',
    description: 'Add a grazing table of savory bites, seasonal fruit, cheese, and sweets to full-service catering from Yhan’s in Fairview, Quezon City.',
    image: 'grazingTableComplete',
    tab: 'grazing-table',
    menuLabel: 'See the grazing table menu',
    sections: [
      { title: 'How does the grazing table work?', text: 'Yhan’s offers the grazing table together with regular catering, for a minimum of 50 guests. The catering inclusions include tables, chairs and service staff.' },
      { title: 'What is served on the grazing table?', text: 'The spread includes savory bites such as empanadas and clubhouse sandwiches, seasonal fruits, a cheese selection and crackers. The menu also lists cupcakes, waffles, cake bites and cookies.' },
      { title: 'How do I include it in my inquiry?', text: 'Select Catering + Grazing Table in the menu, then review your selections. Share your date, guest count and venue so the team can confirm the arrangements.' },
    ],
  },
  {
    slug: 'food-trays',
    name: 'Food trays',
    heading: 'Filipino food trays in Quezon City',
    title: 'Filipino Food Trays in Quezon City',
    description: 'Browse Filipino party trays from Yhan’s in Fairview, from beef kare-kare to pancit and desserts. Each tray serves a minimum of 25 guests.',
    image: 'beefKareKareTray',
    tab: 'food-trays',
    menuLabel: 'Browse the food tray menu',
    sections: [
      { title: 'How many guests does a tray serve?', text: 'Each tray is good for a minimum of 25 guests. Share your guest count and the dishes you’re considering so the team can discuss how many trays your group needs.' },
      { title: 'What dishes can I order by the tray?', text: 'The catalog covers beef, chicken, pork, vegetables, pasta and noodles, fish and seafood, and desserts. Browse options such as beef kare-kare, lumpiang Shanghai, pancit Canton and buko pandan.' },
      { title: 'When should I choose food trays?', text: 'Trays suit shared meals at parties, offices and seminars. For a staffed buffet with tables and chairs, explore full-service catering. For individually portioned meals, see packed meals.' },
    ],
  },
  {
    slug: 'packed-meals',
    name: 'Packed meals',
    heading: 'Packed meals for meetings and group orders',
    title: 'Packed Meals for Groups in Quezon City',
    description: 'See breakfast, lunch and dinner food packs from Yhan’s in Fairview, Quezon City for office teams, seminars and other group orders.',
    image: 'packedMealsGroupOrder',
    tab: 'packed-meals',
    menuLabel: 'Browse breakfast, lunch and dinner',
    sections: [
      { title: 'Who are packed meals for?', text: 'Individually portioned food packs suit office meetings, seminars, call center accounts and other group orders. You can browse breakfast choices separately from lunch and dinner.' },
      { title: 'What is included in a food pack?', text: 'Breakfast choices include options such as longganisa, egg and rice. Lunch and dinner packs include rice and vegetables, with main dishes such as beef caldereta, fried chicken and menudo.' },
      { title: 'How do I request a group order?', text: 'Share your preferred dishes, the number of meals needed, the date and the delivery location. Save dishes or add quantities in the menu before creating your inquiry.' },
    ],
  },
] as const;

export function servicePath(slug: string) {
  return '/services/' + slug;
}
