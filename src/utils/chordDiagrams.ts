import { ChordFingering } from '../types';

export const CHORD_DATABASE: Record<string, ChordFingering> = {
  // C family
  'C': { chord: 'C', frets: ['x', 3, 2, 0, 1, 0], fingers: [null, 3, 2, null, 1, null] },
  'C7': { chord: 'C7', frets: ['x', 3, 2, 3, 1, 0], fingers: [null, 3, 2, 4, 1, null] },
  'Cmaj7': { chord: 'Cmaj7', frets: ['x', 3, 2, 0, 0, 0], fingers: [null, 3, 2, null, null, null] },
  'Cadd9': { chord: 'Cadd9', frets: ['x', 3, 2, 0, 3, 3], fingers: [null, 2, 1, null, 3, 4] },
  'C6': { chord: 'C6', frets: ['x', 3, 2, 2, 1, 0], fingers: [null, 3, 2, 4, 1, null] },
  'C/E': { chord: 'C/E', frets: [0, 3, 2, 0, 1, 0], fingers: [null, 3, 2, null, 1, null] },
  'C/G': { chord: 'C/G', frets: [3, 3, 2, 0, 1, 0], fingers: [3, 4, 2, null, 1, null] },
  'Cm': { chord: 'Cm', frets: ['x', 3, 5, 5, 4, 3], baseFret: 3, barre: { fret: 3, fromString: 5, toString: 1 } },
  'C#': { chord: 'C#', frets: ['x', 4, 6, 6, 6, 4], baseFret: 4, barre: { fret: 4, fromString: 5, toString: 1 } },
  'C#m': { chord: 'C#m', frets: ['x', 4, 6, 6, 5, 4], baseFret: 4, barre: { fret: 4, fromString: 5, toString: 1 } },
  'Csus4': { chord: 'Csus4', frets: ['x', 3, 3, 0, 1, 1], fingers: [null, 3, 4, null, 1, 1] },

  // D family
  'D': { chord: 'D', frets: ['x', 'x', 0, 2, 3, 2], fingers: [null, null, null, 1, 3, 2] },
  'D7': { chord: 'D7', frets: ['x', 'x', 0, 2, 1, 2], fingers: [null, null, null, 2, 1, 3] },
  'Dmaj7': { chord: 'Dmaj7', frets: ['x', 'x', 0, 2, 2, 2], fingers: [null, null, null, 1, 2, 3] },
  'Dm': { chord: 'Dm', frets: ['x', 'x', 0, 2, 3, 1], fingers: [null, null, null, 2, 3, 1] },
  'Dm7': { chord: 'Dm7', frets: ['x', 'x', 0, 2, 1, 1], fingers: [null, null, null, 2, 1, 1] },
  'Dm7/G': { chord: 'Dm7/G', frets: [3, 'x', 0, 2, 1, 1], fingers: [3, null, null, 2, 1, 1] },
  'Dsus4': { chord: 'Dsus4', frets: ['x', 'x', 0, 2, 3, 3], fingers: [null, null, null, 1, 3, 4] },
  'D/F#': { chord: 'D/F#', frets: [2, 0, 0, 2, 3, 2], fingers: [1, null, null, 2, 4, 3] },

  // E family
  'E': { chord: 'E', frets: [0, 2, 2, 1, 0, 0], fingers: [null, 2, 3, 1, null, null] },
  'E7': { chord: 'E7', frets: [0, 2, 0, 1, 0, 0], fingers: [null, 2, null, 1, null, null] },
  'Emaj7': { chord: 'Emaj7', frets: [0, 2, 1, 1, 0, 0], fingers: [null, 3, 1, 2, null, null] },
  'Em': { chord: 'Em', frets: [0, 2, 2, 0, 0, 0], fingers: [null, 2, 3, null, null, null] },
  'Em7': { chord: 'Em7', frets: [0, 2, 2, 0, 3, 0], fingers: [null, 1, 2, null, 3, null] },
  'Esus4': { chord: 'Esus4', frets: [0, 2, 2, 2, 0, 0], fingers: [null, 2, 3, 4, null, null] },
  'E5': { chord: 'E5', frets: [0, 2, 2, 'x', 'x', 'x'], fingers: [null, 1, 2, null, null, null] },

  // F family
  'F': { chord: 'F', frets: [1, 3, 3, 2, 1, 1], baseFret: 1, barre: { fret: 1, fromString: 6, toString: 1 } },
  'Fmaj7': { chord: 'Fmaj7', frets: ['x', 'x', 3, 2, 1, 0], fingers: [null, null, 3, 2, 1, null] },
  'F7': { chord: 'F7', frets: [1, 3, 1, 2, 1, 1], baseFret: 1, barre: { fret: 1, fromString: 6, toString: 1 } },
  'Fm': { chord: 'Fm', frets: [1, 3, 3, 1, 1, 1], baseFret: 1, barre: { fret: 1, fromString: 6, toString: 1 } },
  'Fm6': { chord: 'Fm6', frets: ['x', 'x', 3, 1, 3, 1], fingers: [null, null, 3, 1, 4, 2] },
  'F#m': { chord: 'F#m', frets: [2, 4, 4, 2, 2, 2], baseFret: 2, barre: { fret: 2, fromString: 6, toString: 1 } },
  'F#m7': { chord: 'F#m7', frets: [2, 4, 2, 2, 2, 2], baseFret: 2, barre: { fret: 2, fromString: 6, toString: 1 } },
  'F#': { chord: 'F#', frets: [2, 4, 4, 3, 2, 2], baseFret: 2, barre: { fret: 2, fromString: 6, toString: 1 } },

  // G family
  'G': { chord: 'G', frets: [3, 2, 0, 0, 3, 3], fingers: [2, 1, null, null, 3, 4] },
  'G7': { chord: 'G7', frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, null, null, null, 1] },
  'Gmaj7': { chord: 'Gmaj7', frets: [3, 2, 0, 0, 0, 2], fingers: [2, 1, null, null, null, 3] },
  'G6': { chord: 'G6', frets: [3, 2, 0, 0, 0, 0], fingers: [2, 1, null, null, null, null] },
  'Gm': { chord: 'Gm', frets: [3, 5, 5, 3, 3, 3], baseFret: 3, barre: { fret: 3, fromString: 6, toString: 1 } },
  'Gsus4': { chord: 'Gsus4', frets: [3, 2, 0, 0, 1, 3], fingers: [2, 1, null, null, 3, 4] },
  'G/B': { chord: 'G/B', frets: ['x', 2, 0, 0, 3, 3], fingers: [null, 1, null, null, 3, 4] },

  // A family
  'A': { chord: 'A', frets: ['x', 0, 2, 2, 2, 0], fingers: [null, null, 1, 2, 3, null] },
  'A7': { chord: 'A7', frets: ['x', 0, 2, 0, 2, 0], fingers: [null, null, 2, null, 3, null] },
  'Amaj7': { chord: 'Amaj7', frets: ['x', 0, 2, 1, 2, 0], fingers: [null, null, 2, 1, 3, null] },
  'Am': { chord: 'Am', frets: ['x', 0, 2, 2, 1, 0], fingers: [null, null, 2, 3, 1, null] },
  'Am7': { chord: 'Am7', frets: ['x', 0, 2, 0, 1, 0], fingers: [null, null, 2, null, 1, null] },
  'Am9': { chord: 'Am9', frets: ['x', 0, 2, 4, 1, 0], fingers: [null, null, 2, 4, 1, null] },
  'Asus4': { chord: 'Asus4', frets: ['x', 0, 2, 2, 3, 0], fingers: [null, null, 1, 2, 3, null] },
  'Asus2': { chord: 'Asus2', frets: ['x', 0, 2, 2, 0, 0], fingers: [null, null, 1, 2, null, null] },
  'Am/G': { chord: 'Am/G', frets: [3, 0, 2, 2, 1, 0], fingers: [4, null, 2, 3, 1, null] },

  // B family
  'B': { chord: 'B', frets: ['x', 2, 4, 4, 4, 2], baseFret: 2, barre: { fret: 2, fromString: 5, toString: 1 } },
  'B7': { chord: 'B7', frets: ['x', 2, 1, 2, 0, 2], fingers: [null, 2, 1, 3, null, 4] },
  'Bmaj7': { chord: 'Bmaj7', frets: ['x', 2, 4, 3, 4, 2], baseFret: 2, barre: { fret: 2, fromString: 5, toString: 1 } },
  'Bm': { chord: 'Bm', frets: ['x', 2, 4, 4, 3, 2], baseFret: 2, barre: { fret: 2, fromString: 5, toString: 1 } },
  'Bm7': { chord: 'Bm7', frets: ['x', 2, 4, 2, 3, 2], baseFret: 2, barre: { fret: 2, fromString: 5, toString: 1 } },
  'Bsus4': { chord: 'Bsus4', frets: ['x', 2, 4, 4, 5, 2], baseFret: 2, barre: { fret: 2, fromString: 5, toString: 1 } },
  'Bb': { chord: 'Bb', frets: ['x', 1, 3, 3, 3, 1], baseFret: 1, barre: { fret: 1, fromString: 5, toString: 1 } },
  'Bb7': { chord: 'Bb7', frets: ['x', 1, 3, 1, 3, 1], baseFret: 1, barre: { fret: 1, fromString: 5, toString: 1 } },
  'Bbmaj7': { chord: 'Bbmaj7', frets: ['x', 1, 3, 2, 3, 1], baseFret: 1, barre: { fret: 1, fromString: 5, toString: 1 } },
  'Bbm': { chord: 'Bbm', frets: ['x', 1, 3, 3, 2, 1], baseFret: 1, barre: { fret: 1, fromString: 5, toString: 1 } },
  'Bbm7': { chord: 'Bbm7', frets: ['x', 1, 3, 1, 2, 1], baseFret: 1, barre: { fret: 1, fromString: 5, toString: 1 } },

  // Sharp / Flat & Extended Chords (all 12 roots coverage)
  'C#7': { chord: 'C#7', frets: ['x', 4, 6, 4, 6, 4], baseFret: 4, barre: { fret: 4, fromString: 5, toString: 1 } },
  'C#maj7': { chord: 'C#maj7', frets: ['x', 4, 6, 5, 6, 4], baseFret: 4, barre: { fret: 4, fromString: 5, toString: 1 } },
  'C#m7': { chord: 'C#m7', frets: ['x', 4, 6, 4, 5, 4], baseFret: 4, barre: { fret: 4, fromString: 5, toString: 1 } },
  'Cm7': { chord: 'Cm7', frets: ['x', 3, 5, 3, 4, 3], baseFret: 3, barre: { fret: 3, fromString: 5, toString: 1 } },
  'Csus2': { chord: 'Csus2', frets: ['x', 3, 0, 0, 1, 3], fingers: [null, 2, null, null, 1, 4] },
  'Cdim': { chord: 'Cdim', frets: ['x', 3, 4, 2, 4, 'x'], fingers: [null, 2, 3, 1, 4, null] },
  'Caug': { chord: 'Caug', frets: ['x', 3, 2, 1, 1, 0], fingers: [null, 4, 3, 1, 2, null] },

  'Dadd9': { chord: 'Dadd9', frets: ['x', 'x', 0, 2, 3, 0], fingers: [null, null, null, 1, 3, null] },
  'Dsus2': { chord: 'Dsus2', frets: ['x', 'x', 0, 2, 3, 0], fingers: [null, null, null, 1, 3, null] },
  'D6': { chord: 'D6', frets: ['x', 'x', 0, 2, 0, 2], fingers: [null, null, null, 1, null, 2] },
  'Ddim': { chord: 'Ddim', frets: ['x', 'x', 0, 1, 3, 1], fingers: [null, null, null, 1, 3, 2] },
  'Daug': { chord: 'Daug', frets: ['x', 'x', 0, 3, 3, 2], fingers: [null, null, null, 2, 3, 1] },

  'Eb': { chord: 'Eb', frets: ['x', 6, 8, 8, 8, 6], baseFret: 6, barre: { fret: 6, fromString: 5, toString: 1 } },
  'Eb7': { chord: 'Eb7', frets: ['x', 6, 8, 6, 8, 6], baseFret: 6, barre: { fret: 6, fromString: 5, toString: 1 } },
  'Ebmaj7': { chord: 'Ebmaj7', frets: ['x', 6, 8, 7, 8, 6], baseFret: 6, barre: { fret: 6, fromString: 5, toString: 1 } },
  'Ebm': { chord: 'Ebm', frets: ['x', 6, 8, 8, 7, 6], baseFret: 6, barre: { fret: 6, fromString: 5, toString: 1 } },
  'Ebm7': { chord: 'Ebm7', frets: ['x', 6, 8, 6, 7, 6], baseFret: 6, barre: { fret: 6, fromString: 5, toString: 1 } },

  'Eadd9': { chord: 'Eadd9', frets: [0, 2, 4, 1, 0, 0], fingers: [null, 2, 4, 1, null, null] },
  'Edim': { chord: 'Edim', frets: ['x', 'x', 2, 3, 2, 3], fingers: [null, null, 1, 3, 2, 4] },
  'Eaug': { chord: 'Eaug', frets: [0, 3, 2, 1, 1, 0], fingers: [null, 4, 3, 1, 2, null] },

  'Fsus4': { chord: 'Fsus4', frets: [1, 3, 3, 3, 1, 1], baseFret: 1, barre: { fret: 1, fromString: 6, toString: 1 } },
  'Fadd9': { chord: 'Fadd9', frets: ['x', 'x', 3, 2, 1, 3], fingers: [null, null, 3, 2, 1, 4] },
  'F#7': { chord: 'F#7', frets: [2, 4, 2, 3, 2, 2], baseFret: 2, barre: { fret: 2, fromString: 6, toString: 1 } },
  'F#maj7': { chord: 'F#maj7', frets: [2, 4, 3, 3, 2, 2], baseFret: 2, barre: { fret: 2, fromString: 6, toString: 1 } },

  'Gadd9': { chord: 'Gadd9', frets: [3, 2, 0, 2, 0, 3], fingers: [2, 1, null, 3, null, 4] },
  'Gm7': { chord: 'Gm7', frets: [3, 5, 3, 3, 3, 3], baseFret: 3, barre: { fret: 3, fromString: 6, toString: 1 } },
  'Gdim': { chord: 'Gdim', frets: ['x', 'x', 5, 6, 5, 6], baseFret: 5, fingers: [null, null, 1, 3, 2, 4] },
  'Gaug': { chord: 'Gaug', frets: [3, 2, 1, 0, 0, 3], fingers: [3, 2, 1, null, null, 4] },

  'Ab': { chord: 'Ab', frets: [4, 6, 6, 5, 4, 4], baseFret: 4, barre: { fret: 4, fromString: 6, toString: 1 } },
  'Ab7': { chord: 'Ab7', frets: [4, 6, 4, 5, 4, 4], baseFret: 4, barre: { fret: 4, fromString: 6, toString: 1 } },
  'Abmaj7': { chord: 'Abmaj7', frets: [4, 6, 5, 5, 4, 4], baseFret: 4, barre: { fret: 4, fromString: 6, toString: 1 } },
  'Abm': { chord: 'Abm', frets: [4, 6, 6, 4, 4, 4], baseFret: 4, barre: { fret: 4, fromString: 6, toString: 1 } },
  'Abm7': { chord: 'Abm7', frets: [4, 6, 4, 4, 4, 4], baseFret: 4, barre: { fret: 4, fromString: 6, toString: 1 } },

  'Aadd9': { chord: 'Aadd9', frets: ['x', 0, 2, 4, 2, 0], fingers: [null, null, 1, 3, 2, null] },
  'Aadd2': { chord: 'Aadd2', frets: ['x', 0, 2, 2, 0, 0], fingers: [null, null, 1, 2, null, null] },
  'Adim': { chord: 'Adim', frets: ['x', 0, 1, 2, 1, 'x'], fingers: [null, null, 1, 3, 2, null] },
  'Aaug': { chord: 'Aaug', frets: ['x', 0, 3, 2, 2, 1], fingers: [null, null, 4, 2, 3, 1] },
};

// Auto-populate all 12 roots x common & extended chord qualities if not already defined
const CHROMATIC_ROOTS: { name: string; eFret: number; aFret: number }[] = [
  { name: 'C', eFret: 8, aFret: 3 },
  { name: 'C#', eFret: 9, aFret: 4 },
  { name: 'D', eFret: 10, aFret: 5 },
  { name: 'Eb', eFret: 11, aFret: 6 },
  { name: 'E', eFret: 12, aFret: 7 },
  { name: 'F', eFret: 1, aFret: 8 },
  { name: 'F#', eFret: 2, aFret: 9 },
  { name: 'G', eFret: 3, aFret: 10 },
  { name: 'Ab', eFret: 4, aFret: 11 },
  { name: 'A', eFret: 5, aFret: 12 },
  { name: 'Bb', eFret: 6, aFret: 1 },
  { name: 'B', eFret: 7, aFret: 2 },
];

// Offsets relative to root fret (A-string shape or E-string shape)
const QUALITY_TEMPLATES: { suffix: string; shape: 'E' | 'A'; offsets: (number | 'x')[] }[] = [
  { suffix: '', shape: 'E', offsets: [0, 2, 2, 1, 0, 0] },
  { suffix: 'm', shape: 'E', offsets: [0, 2, 2, 0, 0, 0] },
  { suffix: '7', shape: 'E', offsets: [0, 2, 0, 1, 0, 0] },
  { suffix: 'maj7', shape: 'A', offsets: ['x', 0, 2, 1, 2, 0] },
  { suffix: 'm7', shape: 'E', offsets: [0, 2, 0, 0, 0, 0] },
  { suffix: 'm7b5', shape: 'A', offsets: ['x', 0, 1, 0, 1, 'x'] },
  { suffix: 'dim', shape: 'A', offsets: ['x', 0, 1, 2, 1, 'x'] },
  { suffix: 'dim7', shape: 'A', offsets: ['x', 0, 1, 2, 1, 2] },
  { suffix: 'aug', shape: 'E', offsets: [0, 3, 2, 1, 1, 'x'] },
  { suffix: 'sus2', shape: 'A', offsets: ['x', 0, 2, 2, 0, 0] },
  { suffix: 'sus4', shape: 'E', offsets: [0, 2, 2, 2, 0, 0] },
  { suffix: '7sus4', shape: 'E', offsets: [0, 2, 0, 2, 0, 0] },
  { suffix: '6', shape: 'E', offsets: [0, 2, 2, 1, 2, 0] },
  { suffix: 'm6', shape: 'E', offsets: [0, 2, 2, 0, 2, 0] },
  { suffix: '9', shape: 'A', offsets: ['x', 0, -1, 0, 0, 0] },
  { suffix: 'maj9', shape: 'A', offsets: ['x', 0, -1, 1, 0, 'x'] },
  { suffix: 'm9', shape: 'A', offsets: ['x', 0, -2, 0, 0, 'x'] },
  { suffix: 'add2', shape: 'A', offsets: ['x', 0, 2, 2, 0, 0] },
  { suffix: 'add9', shape: 'E', offsets: [0, 2, 4, 1, 0, 0] },
  { suffix: 'madd9', shape: 'E', offsets: [0, 2, 4, 0, 0, 0] },
  { suffix: '11', shape: 'E', offsets: [0, 0, 0, 1, 0, 0] },
  { suffix: '13', shape: 'E', offsets: [0, 2, 0, 1, 2, 0] },
  { suffix: '5', shape: 'E', offsets: [0, 2, 2, 'x', 'x', 'x'] },
];

for (const root of CHROMATIC_ROOTS) {
  for (const tpl of QUALITY_TEMPLATES) {
    const chordName = `${root.name}${tpl.suffix}`;
    if (CHORD_DATABASE[chordName]) continue;
    const base = tpl.shape === 'E' ? root.eFret : root.aFret;
    const frets = tpl.offsets.map((off) => {
      if (off === 'x') return 'x' as const;
      const f = base + off;
      return f > 12 ? f - 12 : f < 0 ? f + 12 : f;
    });
    const numericFrets = frets.filter((f): f is number => typeof f === 'number' && f > 0);
    const minFret = numericFrets.length > 0 ? Math.min(...numericFrets) : 1;
    CHORD_DATABASE[chordName] = {
      chord: chordName,
      frets,
      baseFret: minFret > 1 ? minFret : 1,
    };
  }
}

export function getChordFingering(
  chordName: string, 
  customChords?: Record<string, ChordFingering>
): ChordFingering | null {
  const clean = chordName.trim();
  if (!clean) return null;
  
  // 1. Check custom fingerings for this song first
  if (customChords && customChords[clean]) {
    return customChords[clean];
  }

  // 2. Direct match in database
  if (CHORD_DATABASE[clean]) return CHORD_DATABASE[clean];

  // 3. Normalize Maj7 / M7 -> maj7
  const normalized = clean
    .replace(/Maj7/g, 'maj7')
    .replace(/M7/g, 'maj7')
    .replace(/maj7/g, 'maj7');

  if (customChords && customChords[normalized]) return customChords[normalized];
  if (CHORD_DATABASE[normalized]) return CHORD_DATABASE[normalized];

  // 4. Try aliases (enharmonic equivalents)
  const aliasMap: Record<string, string> = {
    'Db': 'C#',
    'D#m': 'Ebm',
    'Gb': 'F#',
    'Ab': 'G#',
    'A#': 'Bb',
    'A#m': 'Bbm',
    'G#': 'Ab',
    'G#m': 'Abm',
  };

  if (aliasMap[clean]) {
    const alias = aliasMap[clean];
    if (customChords && customChords[alias]) return customChords[alias];
    if (CHORD_DATABASE[alias]) return CHORD_DATABASE[alias];
  }

  // 5. Slash chord fallback: e.g. "C/E" -> try "C" if full slash not found
  if (clean.includes('/')) {
    const [base] = clean.split('/');
    if (customChords && customChords[base]) return customChords[base];
    if (CHORD_DATABASE[base]) return CHORD_DATABASE[base];
  }

  // 6. Base chord fallback for complex extensions (e.g. "Cadd9" -> "C", "Am9" -> "Am7" -> "Am")
  const rootMatch = clean.match(/^([A-G][b#]?)(m|maj|min)?/i);
  if (rootMatch) {
    const rootBase = rootMatch[0];
    if (CHORD_DATABASE[rootBase]) return CHORD_DATABASE[rootBase];
    const rootOnly = rootMatch[1];
    if (CHORD_DATABASE[rootOnly]) return CHORD_DATABASE[rootOnly];
  }

  return null;
}

export function createDefaultFingering(chordName: string): ChordFingering {
  return {
    chord: chordName,
    frets: ['x', 'x', 0, 0, 0, 0],
    baseFret: 1,
    fingers: [null, null, null, null, null, null]
  };
}

/**
 * Alternative voicings including open-chord variations and barre/easy forms.
 */
export const CHORD_VOICINGS: Record<string, ChordFingering[]> = {
  'C': [
    { chord: 'C', label: '기본 오픈', isOpen: true, frets: ['x', 3, 2, 0, 1, 0], fingers: [null, 3, 2, null, 1, null] },
    { chord: 'C', label: '오픈 C/G (풍성한 저음)', isOpen: true, frets: [3, 3, 2, 0, 1, 0], fingers: [3, 4, 2, null, 1, null] },
    { chord: 'C', label: '바레 (3프렛)', isOpen: false, frets: ['x', 3, 5, 5, 5, 3], baseFret: 3, barre: { fret: 3, fromString: 5, toString: 1 } },
  ],
  'D': [
    { chord: 'D', label: '기본 오픈', isOpen: true, frets: ['x', 'x', 0, 2, 3, 2], fingers: [null, null, null, 1, 3, 2] },
    { chord: 'D', label: '오픈 Dsus2 (서정적)', isOpen: true, frets: ['x', 'x', 0, 2, 3, 0], fingers: [null, null, null, 1, 3, null] },
    { chord: 'D', label: '바레 (5프렛)', isOpen: false, frets: ['x', 5, 7, 7, 7, 5], baseFret: 5, barre: { fret: 5, fromString: 5, toString: 1 } },
  ],
  'E': [
    { chord: 'E', label: '기본 오픈', isOpen: true, frets: [0, 2, 2, 1, 0, 0], fingers: [null, 2, 3, 1, null, null] },
    { chord: 'E', label: '오픈 E5 (파워)', isOpen: true, frets: [0, 2, 2, 'x', 'x', 'x'], fingers: [null, 1, 2, null, null, null] },
  ],
  'F': [
    { chord: 'F', label: '바레 (1프렛)', isOpen: false, frets: [1, 3, 3, 2, 1, 1], baseFret: 1, barre: { fret: 1, fromString: 6, toString: 1 } },
    { chord: 'F', label: '약식 오픈 F (4줄)', isOpen: true, frets: ['x', 'x', 3, 2, 1, 1], fingers: [null, null, 3, 2, 1, 1] },
    { chord: 'F', label: '오픈 Fmaj7 (1번줄 개방)', isOpen: true, frets: ['x', 'x', 3, 2, 1, 0], fingers: [null, null, 3, 2, 1, null] },
  ],
  'Fm': [
    { chord: 'Fm', label: '바레 (1프렛)', isOpen: false, frets: [1, 3, 3, 1, 1, 1], baseFret: 1, barre: { fret: 1, fromString: 6, toString: 1 } },
    { chord: 'Fm', label: '약식 Fm (4줄)', isOpen: false, frets: ['x', 'x', 3, 1, 1, 1], fingers: [null, null, 3, 1, 1, 1] },
  ],
  'G': [
    { chord: 'G', label: '기본 오픈 (4손가락)', isOpen: true, frets: [3, 2, 0, 0, 3, 3], fingers: [2, 1, null, null, 3, 4] },
    { chord: 'G', label: '클래식 오픈 (3손가락)', isOpen: true, frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, null, null, null, 3] },
    { chord: 'G', label: '바레 (3프렛)', isOpen: false, frets: [3, 5, 5, 4, 3, 3], baseFret: 3, barre: { fret: 3, fromString: 6, toString: 1 } },
  ],
  'A': [
    { chord: 'A', label: '기본 오픈', isOpen: true, frets: ['x', 0, 2, 2, 2, 0], fingers: [null, null, 1, 2, 3, null] },
    { chord: 'A', label: '오픈 Asus2 (개방현)', isOpen: true, frets: ['x', 0, 2, 2, 0, 0], fingers: [null, null, 1, 2, null, null] },
    { chord: 'A', label: '바레 (5프렛)', isOpen: false, frets: [5, 7, 7, 6, 5, 5], baseFret: 5, barre: { fret: 5, fromString: 6, toString: 1 } },
  ],
  'Am': [
    { chord: 'Am', label: '기본 오픈', isOpen: true, frets: ['x', 0, 2, 2, 1, 0], fingers: [null, null, 2, 3, 1, null] },
    { chord: 'Am', label: '오픈 Am7 (3번줄 개방)', isOpen: true, frets: ['x', 0, 2, 0, 1, 0], fingers: [null, null, 2, null, 1, null] },
    { chord: 'Am', label: '바레 (5프렛)', isOpen: false, frets: [5, 7, 7, 5, 5, 5], baseFret: 5, barre: { fret: 5, fromString: 6, toString: 1 } },
  ],
  'B': [
    { chord: 'B', label: '바레 (2프렛)', isOpen: false, frets: ['x', 2, 4, 4, 4, 2], baseFret: 2, barre: { fret: 2, fromString: 5, toString: 1 } },
    { chord: 'B', label: '오픈 B7 (대체)', isOpen: true, frets: ['x', 2, 1, 2, 0, 2], fingers: [null, 2, 1, 3, null, 4] },
  ],
  'Bm': [
    { chord: 'Bm', label: '바레 (2프렛)', isOpen: false, frets: ['x', 2, 4, 4, 3, 2], baseFret: 2, barre: { fret: 2, fromString: 5, toString: 1 } },
    { chord: 'Bm', label: '오픈 Bm7 (쉬운 폼)', isOpen: true, frets: ['x', 2, 0, 2, 0, 2], fingers: [null, 1, null, 2, null, 3] },
    { chord: 'Bm', label: '약식 Bm (4줄)', isOpen: false, frets: ['x', 'x', 4, 4, 3, 2], fingers: [null, null, 3, 4, 2, 1] },
  ],
  'Bm7': [
    { chord: 'Bm7', label: '바레 (2프렛)', isOpen: false, frets: ['x', 2, 4, 2, 3, 2], baseFret: 2, barre: { fret: 2, fromString: 5, toString: 1 } },
    { chord: 'Bm7', label: '오픈 Bm7', isOpen: true, frets: ['x', 2, 0, 2, 0, 2], fingers: [null, 1, null, 2, null, 3] },
  ],
};

const GLOBAL_CUSTOM_VOICINGS_KEY = 'guitar_app_global_custom_voicings_v1';

export function getGlobalCustomVoicings(): Record<string, ChordFingering[]> {
  try {
    if (typeof window === 'undefined') return {};
    const raw = localStorage.getItem(GLOBAL_CUSTOM_VOICINGS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveGlobalCustomVoicing(chordName: string, fingering: ChordFingering): void {
  const clean = chordName.trim();
  if (!clean) return;
  const all = getGlobalCustomVoicings();
  const list = all[clean] ? [...all[clean]] : [];
  const isDuplicate = list.some(
    (v) =>
      JSON.stringify(v.frets) === JSON.stringify(fingering.frets) &&
      (v.baseFret || 1) === (fingering.baseFret || 1)
  );
  if (!isDuplicate) {
    list.push({ ...fingering, chord: clean });
    all[clean] = list;
  }
  try {
    localStorage.setItem(GLOBAL_CUSTOM_VOICINGS_KEY, JSON.stringify(all));
  } catch (e) {
    console.warn('Failed to save global custom voicing', e);
  }
}

export function deleteGlobalCustomVoicing(chordName: string, customIndex: number): void {
  const clean = chordName.trim();
  const all = getGlobalCustomVoicings();
  if (!all[clean]) return;
  all[clean] = all[clean].filter((_, idx) => idx !== customIndex);
  if (all[clean].length === 0) delete all[clean];
  try {
    localStorage.setItem(GLOBAL_CUSTOM_VOICINGS_KEY, JSON.stringify(all));
  } catch (e) {
    console.warn('Failed to delete global custom voicing', e);
  }
}

export function renameGlobalCustomVoicing(
  oldChordName: string,
  customIndex: number,
  newChordName: string
): void {
  const oldClean = oldChordName.trim();
  const newClean = newChordName.trim();
  if (!oldClean || !newClean || oldClean === newClean) return;
  const all = getGlobalCustomVoicings();
  const list = all[oldClean];
  if (!list || !list[customIndex]) return;

  const target = { ...list[customIndex], chord: newClean };
  all[oldClean] = list.filter((_, idx) => idx !== customIndex);
  if (all[oldClean].length === 0) delete all[oldClean];

  all[newClean] = all[newClean] ? [...all[newClean], target] : [target];
  try {
    localStorage.setItem(GLOBAL_CUSTOM_VOICINGS_KEY, JSON.stringify(all));
  } catch (e) {
    console.warn('Failed to rename global custom voicing', e);
  }
}

export function getBuiltInVoicingCount(chordName: string): number {
  const clean = chordName.trim();
  if (!clean) return 0;
  if (CHORD_VOICINGS[clean]) return CHORD_VOICINGS[clean].length;
  return getChordFingering(clean) ? 1 : 0;
}

export function isOpenChordFingering(fingering: ChordFingering): boolean {
  if (typeof fingering.isOpen === 'boolean') return fingering.isOpen;
  return !fingering.barre && fingering.frets.some((f) => f === 0);
}

export function getChordVoicings(chordName: string): ChordFingering[] {
  const clean = chordName.trim();
  if (!clean) return [];
  const customMap = getGlobalCustomVoicings();
  const customList = customMap[clean] || [];

  let builtIn: ChordFingering[] = [];
  if (CHORD_VOICINGS[clean]) {
    builtIn = CHORD_VOICINGS[clean];
  } else {
    const base = getChordFingering(clean);
    if (base) {
      builtIn = [{ ...base, label: base.label || (isOpenChordFingering(base) ? '기본 오픈' : '기본 폼') }];
    }
  }

  return [...builtIn, ...customList];
}

export function getAllChordNames(): string[] {
  const customNames = Object.keys(getGlobalCustomVoicings());
  return Array.from(new Set([...Object.keys(CHORD_DATABASE), ...customNames]));
}

export function hasChordInDictionary(chordName: string): boolean {
  const clean = chordName.trim();
  if (!clean) return false;
  if (CHORD_DATABASE[clean]) return true;
  const custom = getGlobalCustomVoicings();
  return Boolean(custom[clean] && custom[clean].length > 0);
}
