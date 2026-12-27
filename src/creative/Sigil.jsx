/*
 * Original sigils, drawn as round family-crest emblems (kamon). One per breathing style,
 * project and corps role. Every path uses pathLength="1" so CSS can draw it stroke by stroke.
 */

export const RING = 'M50 4 C 75.4 4, 96 24.6, 96 50 C 96 75.4, 75.4 96, 50 96 C 24.6 96, 4 75.4, 4 50 C 4 24.6, 24.6 4, 50 4';
export const INNER = 'M50 11 C 71.5 11, 89 28.5, 89 50 C 89 71.5, 71.5 89, 50 89 C 28.5 89, 11 71.5, 11 50 C 11 28.5, 28.5 11, 50 11';

export const MOTIFS = {
  // The domain crest shown on the medallion in the intro
  domain: [
    'M28 50 C 38 35, 62 35, 72 50 C 62 65, 38 65, 28 50',
    'M50 43 C 53.9 43, 57 46.1, 57 50 C 57 53.9, 53.9 57, 50 57 C 46.1 57, 43 53.9, 43 50 C 43 46.1, 46.1 43, 50 43',
    'M50 20 L 50 29',
    'M50 71 L 50 80',
    'M20 50 L 27 50',
    'M73 50 L 80 50',
  ],
  // Breathing styles
  database: [
    'M30 34 C 30 26, 70 26, 70 34 C 70 42, 30 42, 30 34',
    'M30 34 L 30 66',
    'M70 34 L 70 66',
    'M30 50 C 30 58, 70 58, 70 50',
    'M30 66 C 30 74, 70 74, 70 66',
  ],
  systems: [
    'M24 50 C 24 41, 31 34, 40 34 C 49 34, 56 41, 56 50 C 56 59, 49 66, 40 66 C 31 66, 24 59, 24 50',
    'M44 50 C 44 41, 51 34, 60 34 C 69 34, 76 41, 76 50 C 76 59, 69 66, 60 66 C 51 66, 44 59, 44 50',
    'M36 76 C 44 72, 56 80, 64 76',
  ],
  forecast: [
    'M60 24 C 46 24, 34 36, 34 50 C 34 64, 46 76, 60 76 C 50 70, 44 60, 44 50 C 44 40, 50 30, 60 24',
    'M48 66 L 58 56 L 64 60 L 76 44',
    'M69 44 L 76 44 L 76 51',
  ],
  backend: [
    'M50 22 L 72 31 L 72 50 C 72 64, 62 73, 50 78 C 38 73, 28 64, 28 50 L 28 31 Z',
    'M40 50 L 48 58 L 62 42',
  ],
  research: [
    'M50 76 L 50 52',
    'M50 52 L 35 38',
    'M50 52 L 65 38',
    'M35 38 L 27 27',
    'M35 38 L 41 25',
    'M65 38 L 59 25',
    'M65 38 L 73 27',
  ],
  // Projects
  myslate: ['M30 30 L 70 30 L 70 70 L 30 70 Z', 'M38 42 L 62 42', 'M38 52 L 56 52', 'M38 62 L 48 62', 'M58 58 L 64 64 L 70 54'],
  'retail-forecasting': ['M28 44 L 72 44 L 66 72 L 34 72 Z', 'M38 44 C 38 30, 62 30, 62 44', 'M38 63 L 46 57 L 54 61 L 63 52'],
  'file-distribution': [
    'M70 50 C 70 61, 61 70, 50 70 C 39 70, 30 61, 30 50 C 30 39, 39 30, 50 30 L 56 30',
    'M50 24 L 57 30 L 51 36',
    'M45 45 L 55 45 L 55 55 L 45 55 Z',
  ],
  stockvault: [
    'M50 30 C 61 30, 70 39, 70 50 C 70 61, 61 70, 50 70 C 39 70, 30 61, 30 50 C 30 39, 39 30, 50 30',
    'M50 30 L 50 70',
    'M30 50 L 70 50',
    'M36 36 L 64 64',
    'M64 36 L 36 64',
  ],
  sdac: [
    'M48 64 C 48 62, 52 62, 52 64 C 52 66, 48 66, 48 64',
    'M38 54 C 44 46, 56 46, 62 54',
    'M30 46 C 42 34, 58 34, 70 46',
    'M22 38 C 40 22, 60 22, 78 38',
  ],
  'tcp-auction': ['M34 30 L 52 48 L 46 54 L 28 36 Z', 'M49 51 L 70 72', 'M26 72 L 52 72'],
  // Corps roles and the crow
  committee: ['M50 26 L 50 72', 'M30 36 L 70 36', 'M30 36 L 24 52 L 36 52 Z', 'M70 36 L 64 52 L 76 52 Z', 'M40 72 L 60 72'],
  library: ['M50 34 L 50 70', 'M50 34 C 42 28, 30 28, 24 32 L 24 68 C 30 64, 42 64, 50 70', 'M50 34 C 58 28, 70 28, 76 32 L 76 68 C 70 64, 58 64, 50 70'],
  hackathon: ['M55 22 L 36 54 L 50 54 L 44 78 L 66 44 L 52 44 Z'],
  crow: ['M26 56 C 38 40, 56 37, 74 43 L 65 48 L 74 55 C 58 58, 42 62, 26 56 Z', 'M62 45 C 62 44, 64 44, 64 45', 'M40 60 L 36 70', 'M48 60 L 46 70'],
};

export default function Sigil({ name, className = '', label }) {
  const paths = MOTIFS[name] || [];
  return (
    <svg
      className={`sigil ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      <path pathLength="1" d={RING} className="sigil-ring" style={{ '--j': 0 }} />
      <path pathLength="1" d={INNER} className="sigil-inner" style={{ '--j': 1 }} />
      {paths.map((d, j) => (
        <path key={j} pathLength="1" d={d} style={{ '--j': j + 2 }} />
      ))}
    </svg>
  );
}
