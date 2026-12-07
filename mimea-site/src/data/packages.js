import { Sprout, HeartHandshake } from 'lucide-react';

// Projects as described in the current funding proposals (Förderanträge 08–11/2026).
// Amounts live here; all text lives in the locale files under `projects.<slug>`.
// Budget lines and contribution tiers are keyed so each label can be translated.
export const PROJECTS = [
  {
    slug: 'lernfarm',
    icon: Sprout,
    image: '/proj-lernfarm.jpg',
    amount: 150000,
    featured: true,
    budget: [
      { key: 'basis', amount: 48000 },
      { key: 'kinder', amount: 20000 },
      { key: 'frauen', amount: 22000 },
      { key: 'klima', amount: 24000 },
      { key: 'programm', amount: 14000 },
      { key: 'pm', amount: 12000 },
      { key: 'reserve', amount: 10000 }
    ],
    tiers: [
      { key: 'lead', amount: 50000 },
      { key: 'area', amount: 20000 },
      { key: 'facility', amount: 10000 },
      { key: 'year', amount: 5000 }
    ]
  },
  {
    slug: 'muetter',
    icon: HeartHandshake,
    image: '/proj-muetter.jpg',
    amount: 42440,
    perYear: true,
    budget: [
      { key: 'school', amount: 28130 },
      { key: 'food', amount: 6190 },
      { key: 'psy', amount: 2190 },
      { key: 'monitoring', amount: 4100 },
      { key: 'reserve', amount: 1830 }
    ],
    tiers: [
      { key: 'full', amount: 42440 },
      { key: 'school', amount: 28130 },
      { key: 'food', amount: 6190 },
      { key: 'psy', amount: 2190 }
    ]
  }
];

// Lernfarm funding over three years. Update `secured` with every new commitment.
export const LERNFARM_YEARS = [
  { year: 2026, need: 85000, secured: 64000 },
  { year: 2027, need: 50000, secured: 0 },
  { year: 2028, need: 15000, secured: 0 }
];

export const FIRST_YEAR = LERNFARM_YEARS[0];
export const FIRST_YEAR_SHARE = Math.round((FIRST_YEAR.secured / FIRST_YEAR.need) * 100);

// CHF with Swiss apostrophe thousands separator, e.g. 30000 -> "CHF 30'000".
export const formatCHF = (amount) => `CHF ${amount.toLocaleString('de-CH').replace(/[’ ]/g, "'")}`;

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug) || null;
