export const noteColors: Record<string, string> = {
  'C': '#FF6B6B',
  'C#': '#4ECDC4',
  'D': '#45B7D1', 
  'D#': '#96CEB4',
  'E': '#FECA57',
  'F': '#FF9FF3',
  'F#': '#54A0FF',
  'G': '#5F27CD',
  'G#': '#00D2D3',
  'A': '#FF9F43',
  'A#': '#F0932B',
  'B': '#6C5CE7'
};

// Afinación estándar de guitarra (de la 6ª cuerda a la 1ª)
const openStrings = ['E', 'A', 'D', 'G', 'B', 'E'];

// Secuencia cromática de notas
const chromaticScale = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function getNoteAtPosition(stringIndex: number, fret: number): string {
  const openNote = openStrings[stringIndex];
  const openNoteIndex = chromaticScale.indexOf(openNote);
  const noteIndex = (openNoteIndex + fret) % 12;
  return chromaticScale[noteIndex];
}

export function getRandomNote(): string {
  return chromaticScale[Math.floor(Math.random() * chromaticScale.length)];
}

export function getAllNotesOnFretboard(): Array<{string: number, fret: number, note: string}> {
  const allNotes = [];
  for (let stringIndex = 0; stringIndex < 6; stringIndex++) {
    for (let fret = 0; fret <= 22; fret++) {
      allNotes.push({
        string: stringIndex,
        fret: fret,
        note: getNoteAtPosition(stringIndex, fret)
      });
    }
  }
  return allNotes;
}