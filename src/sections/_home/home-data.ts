export type RoomKind = 'hack-me' | 'stress-test' | 'dev-world';

export type RoomFilter = 'all' | RoomKind;

export type ArenaRoom = {
  id: string;
  name: string;
  kind: RoomKind;
  builder: string;
  description: string;
  stack: string[];
  testersLive: number;
  pinnedBugs: number;
  forks: number;
  latestFinding: string;
  findingLabel: string;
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

export const TECH_OPTIONS = [
  'Zero-Build JS + JSDoc',
  'Next.js',
  'React + Vite',
  'Vue',
  'Svelte',
  'Astro',
  'Python',
];

export const ARENA_ROOMS: ArenaRoom[] = [
  {
    id: 'viral-waitlist',
    name: 'Viral SaaS Waitlist + Referral API',
    kind: 'hack-me',
    builder: 'Lovable',
    description: 'A modern waitlist with referral system.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    testersLive: 24,
    pinnedBugs: 6,
    forks: 42,
    latestFinding: 'Authorization issue',
    findingLabel: 'Pinned',
  },
  {
    id: 'invoice-checkout',
    name: 'AI Invoice & Checkout Calculator',
    kind: 'stress-test',
    builder: 'Bolt',
    description: 'Smart invoicing for modern teams.',
    stack: ['Next.js', 'Stripe', 'Tailwind'],
    testersLive: 12,
    pinnedBugs: 3,
    forks: 28,
    latestFinding: 'Testing payment flow…',
    findingLabel: 'In progress',
  },
  {
    id: 'interactive-sandbox',
    name: 'Interactive Sandbox',
    kind: 'dev-world',
    builder: 'Cursor',
    description: 'Explore, test, and remix.',
    stack: ['TypeScript', 'React', 'Docker'],
    testersLive: 31,
    pinnedBugs: 8,
    forks: 67,
    latestFinding: 'Memory leak',
    findingLabel: 'Top finding',
  },
  {
    id: 'shop-sandbox',
    name: 'Shop Sandbox',
    kind: 'hack-me',
    builder: 'v0',
    description: 'A lightweight storefront built for remixing.',
    stack: ['Next.js', 'Stripe', 'Postgres'],
    testersLive: 67,
    pinnedBugs: 5,
    forks: 432,
    latestFinding: 'Coupon stacking applies twice when the cart refreshes mid-checkout.',
    findingLabel: 'Pinned',
  },
  {
    id: 'kanban-kit',
    name: 'Kanban Kit',
    kind: 'stress-test',
    builder: 'Replit',
    description: 'A shared board ready for high-volume testing.',
    stack: ['Svelte', 'Supabase', 'WebSocket'],
    testersLive: 93,
    pinnedBugs: 4,
    forks: 388,
    latestFinding: 'Dragging 200 cards at once freezes the board for about three seconds.',
    findingLabel: 'In progress',
  },
  {
    id: 'docs-forge',
    name: 'Docs Forge',
    kind: 'dev-world',
    builder: 'StackBlitz',
    description: 'A fast documentation site with live examples.',
    stack: ['Astro', 'MDX', 'TypeScript'],
    testersLive: 24,
    pinnedBugs: 1,
    forks: 156,
    latestFinding: 'Code blocks lose line numbers after a hot reload in dev mode.',
    findingLabel: 'Top finding',
  },
];
