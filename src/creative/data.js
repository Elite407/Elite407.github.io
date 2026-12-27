/*
 * Playful mode content. The framing is Jujutsu Kaisen and Demon Slayer; every fact and
 * number comes from src/data/projects.js and must stay true.
 */

export const STYLES = [
  {
    id: 'database',
    name: 'Database Breathing',
    kanji: '水',
    color: '#4AA3FF',
    forms: [
      { form: 'First Form', name: 'Normal Form Slash', detail: 'A 14-table BCNF schema', slug: 'stockvault' },
      { form: 'Second Form', name: 'Trigger Cascade', detail: '9 PL/pgSQL triggers run the whole trade lifecycle', slug: 'stockvault' },
      { form: 'Third Form', name: 'Index Strike', detail: '19 targeted indexes, up to 900× faster reads at 1M rows', slug: 'stockvault' },
      { form: 'Fourth Form', name: 'Batched Query', detail: 'About 25 queries per request cut to 3', slug: 'myslate' },
    ],
  },
  {
    id: 'systems',
    name: 'Systems Breathing',
    kanji: '炎',
    color: '#FF7A3D',
    forms: [
      { form: 'First Form', name: 'Framed Protocol', detail: 'A 9-byte binary frame header over raw TCP', slug: 'file-distribution' },
      { form: 'Second Form', name: 'Byte-offset Resume', detail: '1.34 MB/s at 2% faults, where restarting fell to 0.05', slug: 'file-distribution' },
      { form: 'Third Form', name: 'Thread Dance', detail: '5 pthreads with mutexes and condition variables', slug: 'tcp-auction' },
      { form: 'Fourth Form', name: 'Heartbeat Watch', detail: 'Dead clients evicted after a 10 s timeout', slug: 'tcp-auction' },
    ],
  },
  {
    id: 'forecast',
    name: 'Forecast Breathing',
    kanji: '月',
    color: '#C4B5FD',
    forms: [
      { form: 'First Form', name: 'Bottom-up Gathering', detail: '1,782 store × family series, summed', slug: 'retail-forecasting' },
      { form: 'Second Form', name: 'Rolling Judgement', detail: '21 rolling 16-day forecasts, 36% below a 4-week average', slug: 'retail-forecasting' },
      { form: 'Third Form', name: 'SHAP Sight', detail: 'The 7-day average drives about half of the effect', slug: 'retail-forecasting' },
      { form: 'Fourth Form', name: 'Guarded Oracle', detail: 'A Gemini analyst with 10 tools; 24 of 24 offline attacks blocked', slug: 'retail-forecasting' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend Breathing',
    kanji: '風',
    color: '#6EE7B7',
    forms: [
      { form: 'First Form', name: 'Cache Form', detail: 'A Caffeine cache took p95 from 1.1 s to 118 ms', slug: 'myslate' },
      { form: 'Second Form', name: 'Test Wall', detail: '566 backend tests; 90% branch coverage', slug: 'myslate' },
      { form: 'Third Form', name: 'Pipeline Flow', detail: 'Path-filtered CI and containers published to GHCR', slug: 'myslate' },
      { form: 'Fourth Form', name: 'Child Guard', detail: 'HMAC calls, PII scrubbing and parental consent', slug: 'myslate' },
    ],
  },
  {
    id: 'research',
    name: 'Research Breathing',
    kanji: '雷',
    color: '#F6D743',
    forms: [
      { form: 'First Form', name: 'Reproduction', detail: 'Rebuilt an IEEE Trans. Commun. semantic-communication framework', slug: 'sdac' },
      { form: 'Second Form', name: 'k-d Tree Strike', detail: 'Codebook lookup from O(M) to O(log M), 16–256× faster', slug: 'sdac' },
    ],
  },
];

export const RECORDS = [
  {
    slug: 'myslate',
    grade: 'Special grade',
    curse: 'The N+1 Curse',
    lore: 'One catalog request ran about 25 queries in a row against a remote database.',
    technique: 'Batched JPQL and a Caffeine cache',
    label: 'Catalog p95',
    before: '7.7 s',
    after: '118 ms',
  },
  {
    slug: 'retail-forecasting',
    grade: 'Special grade',
    curse: "The Average That Wouldn't Lose",
    lore: 'Classical models barely beat a simple 4-week average on 16-day forecasts.',
    technique: 'Bottom-up LightGBM over 1,782 series',
    label: 'National MAE, 16 days ahead',
    before: '86.2k',
    after: '55.0k',
  },
  {
    slug: 'file-distribution',
    grade: 'Special grade',
    curse: 'The Dropped Connection',
    lore: 'Every disconnect sent the transfer back to byte zero.',
    technique: 'Byte-offset session resume',
    label: 'Throughput at 2% faults',
    before: '0.05 MB/s',
    after: '1.34 MB/s',
  },
  {
    slug: 'stockvault',
    grade: 'Grade 1',
    curse: 'The Slow Ledger',
    lore: 'A brokerage ledger has to settle orders, holdings and balances together.',
    technique: 'A BCNF schema and 19 targeted indexes',
    label: 'Reads at 1M rows',
    before: null,
    after: 'up to 900× faster',
  },
  {
    slug: 'sdac',
    grade: 'Grade 1',
    curse: 'The Brute-force Lookup',
    lore: 'Every symbol searched the whole codebook.',
    technique: 'k-d tree nearest-neighbour search',
    label: 'Codebook lookup',
    before: 'O(M)',
    after: 'O(log M)',
  },
  {
    slug: 'tcp-auction',
    grade: 'Grade 2',
    curse: 'The Ghost Bidders',
    lore: 'Dead clients could stall a live auction.',
    technique: 'A PING/PONG heartbeat with 10 s eviction',
    label: 'Concurrency',
    before: null,
    after: '5 threads, pure C',
  },
];

export const CONCENTRATION = [
  { name: 'Measure first', detail: 'A number I trust before I touch anything: load tests, rolling forecasts, fault injection.' },
  { name: 'Fix the cause', detail: 'The catalog was slow because of 25 queries in a row, not because the database was slow.' },
  { name: 'Prove it', detail: 'Same scripts before and after, results committed, limits written down.' },
];

export const CORPS = [
  {
    sigil: 'committee',
    title: 'Hashira of the Academic Committee',
    real: 'Deputy Convener, Academic Committee',
    where: 'DA-IICT',
    when: 'Apr 2025 to now',
    detail: 'Represents 2,000+ students to faculty and the Dean.',
  },
  {
    sigil: 'library',
    title: 'Kakushi of the Library Hub',
    real: 'Rural Intern, Craft Silicon Foundation India',
    where: 'Ahmedabad',
    when: 'Dec 2025',
    detail: 'Digitized 1,000+ books and proposed an IoT barcode system.',
  },
  {
    sigil: 'hackathon',
    title: 'Quartermaster of Tic-Tech-Toe',
    real: 'Operations Lead, Tic-Tech-Toe hackathon',
    where: 'DA-IICT',
    when: 'Apr 2025',
    detail: '200+ participants: sponsorships, budget and the event itself.',
  },
];

export const GRADES = [
  { label: 'Codeforces, max rating', value: '1376', live: true },
  { label: 'LeetCode, max contest rating', value: '1,719' },
  { label: 'JEE Main 2024, percentile', value: '99.80' },
  { label: 'JEE Advanced 2024, all-India rank', value: '5,878' },
  { label: 'NSEP 2022, physics', value: 'Top 1%' },
  { label: 'NSEA 2022, astronomy rank', value: '250 of 13,201' },
  { label: 'INAO 2023, astronomy', value: 'National stage' },
];
