import React from 'react';
import { getNoteAtPosition, noteColors } from '../utils/guitarNotes';
import { GameState } from '../types';

interface GuitarNeckProps {
  gameState: GameState;
  onFretClick: (stringIndex: number, fret: number, note: string) => void;
  highlightedPositions?: Array<{string: number, fret: number}>;
}

const GuitarNeck: React.FC<GuitarNeckProps> = ({ 
  gameState, 
  onFretClick, 
  highlightedPositions = [] 
}) => {
  const stringNames = ['1ª (Mi)', '2ª (Si)', '3ª (Sol)', '4ª (Re)', '5ª (La)', '6ª (Mi)'];
  const fretMarkers = [3, 5, 7, 9, 12, 15, 17, 19, 21];
  const doubleFretMarkers = [12];

  const isHighlighted = (stringIndex: number, fret: number) => {
    return highlightedPositions.some(pos => pos.string === stringIndex && pos.fret === fret);
  };

  const getFretStyle = (stringIndex: number, fret: number) => {
    const note = getNoteAtPosition(stringIndex, fret);
    const isCurrentTarget = gameState.mode === 'quiz' && note === gameState.currentNote;
    const highlighted = isHighlighted(stringIndex, fret);
    
    let backgroundColor = 'bg-amber-100 hover:bg-amber-200';
    let textColor = 'text-gray-700';
    let borderColor = 'border-amber-300';
    
    if (gameState.showAllNotes || gameState.mode === 'exploration') {
      backgroundColor = `bg-opacity-80 hover:bg-opacity-100`;
      textColor = 'text-white font-semibold';
    }
    
    if (highlighted) {
      borderColor = 'border-green-500 border-4';
      backgroundColor += ' ring-4 ring-green-300';
    }
    
    if (isCurrentTarget && gameState.showAllNotes) {
      borderColor = 'border-blue-500 border-4';
      backgroundColor += ' ring-4 ring-blue-300 animate-pulse';
    }

    return { backgroundColor, textColor, borderColor };
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <div className="bg-gradient-to-b from-amber-700 to-amber-900 rounded-lg shadow-2xl p-6">
        {/* Marcadores de trastes */}
        <div className="flex justify-start ml-16 mb-2">
          {Array.from({length: 23}, (_, fret) => (
            <div key={fret} className="relative" style={{width: '40px'}}>
              {fretMarkers.includes(fret) && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  {doubleFretMarkers.includes(fret) ? (
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 bg-amber-200 rounded-full mb-1"></div>
                      <div className="w-2 h-2 bg-amber-200 rounded-full"></div>
                    </div>
                  ) : (
                    <div className="w-3 h-3 bg-amber-200 rounded-full"></div>
                  )}
                </div>
              )}
              <div className="text-amber-200 text-xs font-semibold text-center mt-8">
                {fret}
              </div>
            </div>
          ))}
        </div>

        {/* Diapasón */}
        <div className="space-y-1">
          {stringNames.map((stringName, stringIndex) => (
            <div key={stringIndex} className="flex items-center">
              <div className="w-16 text-amber-200 text-sm font-semibold text-right pr-2">
                {stringName}
              </div>
              <div className="flex">
                {Array.from({length: 23}, (_, fret) => {
                  const note = getNoteAtPosition(stringIndex, fret);
                  const styles = getFretStyle(stringIndex, fret);
                  
                  return (
                    <button
                      key={fret}
                      onClick={() => onFretClick(stringIndex, fret, note)}
                      className={`
                        w-10 h-8 border ${styles.borderColor} ${styles.textColor}
                        transition-all duration-200 text-xs font-bold
                        transform hover:scale-110 active:scale-95
                        ${fret === 0 ? 'rounded-l-lg' : ''}
                        ${fret === 22 ? 'rounded-r-lg' : ''}
                      `}
                      style={{
                        backgroundColor: gameState.showAllNotes || gameState.mode === 'exploration' 
                          ? noteColors[note] 
                          : undefined
                      }}
                      title={`${stringName} - Traste ${fret} - ${note}`}
                    >
                      {(gameState.showAllNotes || gameState.mode === 'exploration') && note}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GuitarNeck;