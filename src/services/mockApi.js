function clonePayload(payload) {
  if (typeof structuredClone === 'function') {
    return structuredClone(payload);
  }

  return JSON.parse(JSON.stringify(payload));
}

const delay = (payload, ms = 520) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(clonePayload(payload)), ms);
  });

const ticketOptions = [
  {
    id: 'individual-weekday',
    mode: 'individual',
    label: 'Individual Weekday',
    note: 'Monday to Friday admission',
    price: 25000,
  },
  {
    id: 'individual-weekend',
    mode: 'individual',
    label: 'Individual Weekend',
    note: 'Saturday, Sunday, and public holidays',
    price: 30000,
  },
  {
    id: 'group-reservation',
    mode: 'group',
    label: 'Group Reservation',
    note: 'Reserved entry for groups of 10 or more',
    price: 22000,
  },
];

const reservations = {
  'CEL-2026-104': {
    id: 'CEL-2026-104',
    status: 'success',
    title: 'Confirmed Reservation',
    message: 'Your visit is confirmed for the morning entry window.',
  },
  'CEL-2026-219': {
    id: 'CEL-2026-219',
    status: 'pending',
    title: 'Pending Payment',
    message: 'We are waiting for payment confirmation from your bank.',
  },
};

const events = [
  {
    id: 'sunset-bloom',
    title: 'Sunset Bloom Parade',
    date: 'June 14, 2026',
    description:
      'A golden-hour garden procession with floral costumes, live acoustic music, and dusk photography sessions.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'lantern-night',
    title: 'Lantern Night Garden',
    date: 'July 04, 2026',
    description:
      'An evening route through illuminated floral corridors, warm lantern installations, and curated tea service.',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'hanbok-weekend',
    title: 'Hanbok Weekend Studio',
    date: 'August 09, 2026',
    description:
      'A Little Korea portrait weekend with garden styling, rental costumes, and same-day editorial photo sets.',
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'harvest-table',
    title: 'Harvest Table Brunch',
    date: 'September 20, 2026',
    description:
      'A seasonal long-table brunch beside the flower beds, pairing local produce with Celosia house drinks.',
    image:
      'https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=1200&q=80',
  },
];

const cafeMenu = [
  {
    id: 'garden',
    venue: 'Cafe Garden Celosia',
    summary: 'Terrace coffee, light plates, and bright garden desserts.',
    heroImage:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    categories: [
      {
        id: 'garden-beverages',
        title: 'Beverages',
        image:
          'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
        items: [
          { name: 'Celosia Latte', description: 'Espresso, milk, palm sugar', price: 32000 },
          { name: 'Iced Garden Tea', description: 'Jasmine tea, citrus, mint', price: 26000 },
          { name: 'Strawberry Bloom Soda', description: 'Berry syrup, lime, soda', price: 30000 },
        ],
      },
      {
        id: 'garden-snacks',
        title: 'Snacks',
        image:
          'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80',
        items: [
          { name: 'Banana Fritter Stack', description: 'Crisp banana, honey, sesame', price: 28000 },
          { name: 'Cassava Fries', description: 'Garlic salt, green chili dip', price: 24000 },
          { name: 'Butter Croissant', description: 'Warm pastry, garden jam', price: 27000 },
        ],
      },
      {
        id: 'garden-dessert',
        title: 'Dessert',
        image:
          'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
        items: [
          { name: 'Petal Panna Cotta', description: 'Vanilla cream, berry coulis', price: 36000 },
          { name: 'Matcha Cream Roll', description: 'Soft sponge, matcha filling', price: 34000 },
        ],
      },
    ],
  },
  {
    id: 'signature',
    venue: 'Celosia Signature Resto',
    summary: 'A slower dining room for Indonesian classics and shared plates.',
    heroImage:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    categories: [
      {
        id: 'signature-main',
        title: 'Main Course',
        image:
          'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80',
        items: [
          { name: 'Nasi Goreng Celosia', description: 'Fragrant rice, egg, chicken satay', price: 48000 },
          { name: 'Soto Bandungan', description: 'Clear broth, herbs, shredded chicken', price: 42000 },
          { name: 'Grilled Gurame', description: 'Sweet soy glaze, sambal, rice', price: 68000 },
        ],
      },
      {
        id: 'signature-snacks',
        title: 'Snacks',
        image:
          'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=900&q=80',
        items: [
          { name: 'Tempe Mendoan', description: 'Thin fried tempe, soy chili', price: 26000 },
          { name: 'Chicken Spring Rolls', description: 'Crisp roll, sweet chili', price: 32000 },
        ],
      },
      {
        id: 'signature-beverages',
        title: 'Beverages',
        image:
          'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80',
        items: [
          { name: 'Wedang Jahe', description: 'Warm ginger, lemongrass, palm sugar', price: 24000 },
          { name: 'Avocado Coffee', description: 'Avocado cream, espresso, chocolate', price: 38000 },
          { name: 'Lime Leaf Cooler', description: 'Kaffir lime, cucumber, soda', price: 30000 },
        ],
      },
    ],
  },
];

export function fetchTicketOptions() {
  return delay(ticketOptions, 420);
}

export function createTicketBooking(payload) {
  const suffix = String(Math.floor(100 + Math.random() * 900));
  return delay(
    {
      id: `CEL-2026-${suffix}`,
      status: payload.mode === 'group' ? 'pending' : 'success',
      title: payload.mode === 'group' ? 'Reservation Received' : 'Ticket Confirmed',
      message:
        payload.mode === 'group'
          ? 'Our reservations team will confirm your group arrival window.'
          : 'Your digital ticket is ready for the selected visit date.',
    },
    640
  );
}

export function checkReservationStatus(bookingId) {
  const normalized = bookingId.trim().toUpperCase();
  return delay(
    reservations[normalized] ?? {
      id: normalized || 'UNKNOWN',
      status: 'pending',
      title: 'Booking Under Review',
      message: 'We could not match the ID yet. Please check again after a few minutes.',
    },
    560
  );
}

export function fetchEvents() {
  return delay(events, 580);
}

export function fetchCafeMenu() {
  return delay(cafeMenu, 580);
}
