/*
 * Ballpoint sketches of what I do away from the keyboard, drawn around the portrait.
 * Every path uses pathLength="1", so one CSS dash animation draws each sketch stroke by stroke.
 */

const SKETCHES = [
  {
    id: 'badminton',
    note: 'badminton',
    paths: [
      'M25 49 C 25 57, 39 57, 39 49 C 39 45, 25 45, 25 49',
      'M26 46 L 15 13',
      'M32 45 L 32 10',
      'M38 46 L 49 13',
      'M15 13 C 24 8, 40 8, 49 13',
      'M19 27 C 27 24, 37 24, 45 27',
    ],
  },
  {
    id: 'swimming',
    note: 'swimming',
    paths: [
      'M44 24 C 44 20.5, 49 20.5, 49 24 C 49 27.5, 44 27.5, 44 24',
      'M14 36 C 22 24, 33 22, 42 30',
      'M6 44 C 12 38, 18 50, 24 44 S 36 38, 42 44 S 54 50, 60 44',
      'M6 54 C 12 48, 18 60, 24 54 S 36 48, 42 54 S 54 60, 60 54',
    ],
  },
  {
    id: 'cricket',
    note: 'cricket. RCB, and Virat Kohli',
    paths: [
      'M17 55 L 40 22 L 47 27 L 24 60 Z',
      'M44 24 L 52 12',
      'M50 13 L 54 16',
      'M51 47 C 51 43.5, 57 43.5, 57 47 C 57 50.5, 51 50.5, 51 47',
      'M52 45 C 54 46, 55 47.5, 56 49',
    ],
  },
  {
    id: 'football',
    note: 'Real Madrid, and Ronaldo',
    paths: [
      'M52 34 C 52 46, 43 54, 32 54 C 21 54, 12 46, 12 34 C 12 22, 21 14, 32 14 C 43 14, 52 22, 52 34',
      'M32 27 L 39 32 L 36 40 L 28 40 L 25 32 Z',
      'M32 27 L 32 15',
      'M39 32 L 50 28',
      'M36 40 L 42 51',
      'M28 40 L 22 51',
      'M25 32 L 14 28',
    ],
  },
  {
    id: 'astronomy',
    note: 'astronomy and physics',
    paths: [
      'M12 36 L 42 20 L 46 28 L 16 44 Z',
      'M42 20 L 48 17 L 51 24 L 46 28',
      'M28 38 L 20 58',
      'M28 38 L 36 58',
      'M52 6 L 54 11 L 59 11 L 55 14 L 57 19 L 52 16 L 47 19 L 49 14 L 45 11 L 50 11 Z',
    ],
  },
];

export default function Hobbies({ drawn }) {
  return (
    <ul className={`hobbies${drawn ? ' is-drawn' : ''}`} aria-label="Away from the keyboard">
      {SKETCHES.map((s, i) => (
        <li key={s.id} className={`hobby hobby-${s.id}`} style={{ '--i': i }}>
          <svg className="hobby-sketch" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            {s.paths.map((d, j) => (
              <path key={j} pathLength="1" d={d} style={{ '--j': j }} />
            ))}
          </svg>
          <span className="hobby-note">{s.note}</span>
        </li>
      ))}
    </ul>
  );
}
