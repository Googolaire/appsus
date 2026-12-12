export type RoomKind = 'hack-me' | 'stress-test' | 'dev-world';

export type RoomFilter = 'all' | RoomKind;

export type ArenaRoom = {
  id: string;
  name: string;
  kind: RoomKind;
  stack: string[];
  testersLive: number;
  pinnedBugs: number;
  forks: number;
  latestFinding: string;
};

export const ROOM_KIND_LABELS: Record<RoomKind, string> = {
  'hack-me': 'Hack-Me',
  'stress-test': 'Stress-Test',
  'dev-world': 'Dev World',
};

export const ROOM_FILTERS: { value: RoomFilter; label: string }[] = [
  { value: 'all', label: 'All Rooms' },
  { value: 'hack-me', label: 'Hack-Me' },
  { value: 'stress-test', label: 'Stress-Test' },
  { value: 'dev-world', label: 'Dev Worlds' },
];

export const TECH_OPTIONS = ['Next.js', 'React + Vite', 'Vue', 'Svelte', 'Astro', 'Python'];

export const ARENA_ROOMS: ArenaRoom[] = [
  {
    id: 'ledger-lite',
    name: 'Ledger Lite',
    kind: 'hack-me',
    stack: ['Next.js', 'Postgres'],
    testersLive: 42,
    pinnedBugs: 7,
    forks: 318,
    latestFinding: 'Invoice totals drift by a cent when the currency has zero decimals.',
  },
  {
    id: 'pulse-feed',
    name: 'Pulse Feed',
    kind: 'stress-test',
    stack: ['React', 'WebSocket'],
    testersLive: 118,
    pinnedBugs: 3,
    forks: 904,
    latestFinding: 'Feed stalls after about 4,000 queued events, and reconnect drops the cursor.',
  },
  {
    id: 'tiny-crm',
    name: 'Tiny CRM',
    kind: 'dev-world',
    stack: ['Vue', 'SQLite'],
    testersLive: 16,
    pinnedBugs: 2,
    forks: 121,
    latestFinding: 'Search ignores accents, so two contacts named José and Jose never merge.',
  },
  {
    id: 'shop-sandbox',
    name: 'Shop Sandbox',
    kind: 'hack-me',
    stack: ['Next.js', 'Stripe'],
    testersLive: 67,
    pinnedBugs: 5,
    forks: 432,
    latestFinding: 'Coupon stacking applies twice when the cart refreshes mid-checkout.',
  },
  {
    id: 'kanban-kit',
    name: 'Kanban Kit',
    kind: 'stress-test',
    stack: ['Svelte', 'Supabase'],
    testersLive: 93,
    pinnedBugs: 4,
    forks: 388,
    latestFinding: 'Dragging 200 cards at once freezes the board for about three seconds.',
  },
  {
    id: 'docs-forge',
    name: 'Docs Forge',
    kind: 'dev-world',
    stack: ['Astro', 'MDX'],
    testersLive: 24,
    pinnedBugs: 1,
    forks: 156,
    latestFinding: 'Code blocks lose line numbers after a hot reload in dev mode.',
  },
];
