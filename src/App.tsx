import React, { useState, useCallback } from 'react';
import GuitarNeck from './components/GuitarNeck';
import GameInterface from './components/GameInterface';
import { GameState } from './types';
import { getRandomNote, getAllNotesOnFretboard } from './utils/guitarNotes';

function App() {
  const [gameState, setGameState] = useState<GameState>({
    mode: 'exploration',
    currentNote: getRandomNote(),
    score: 0,
    attempts: 0,
    level: 'easy',
    showAllNotes: true
  });

  const [lastClickedNote, setLastClickedNote] = useState<string>('');
  const [highlightedPositions, setHighlightedPositions] = useState<Array<{string: number, fret: number}>>([]);

  const handleFretClick = useCallback((stringIndex: number, fret: number, note: string) => {
    setLastClickedNote(note);
    
    if (gameState.mode === 'quiz') {
      const isCorrect = note === gameState.currentNote;
      
      setGameState(prev => ({
        ...prev,
        score: isCorrect ? prev.score + 1 : prev.score,
        attempts: prev.attempts + 1
      }));

      if (isCorrect) {
        // Destacar todas las posiciones con la nota correcta
        const allNotes = getAllNotesOnFretboard();
        const correctPositions = allNotes
          .filter(pos => pos.note === note)
          .map(pos => ({ string: pos.string, fret: pos.fret }));
        
        setHighlightedPositions(correctPositions);
        
        // Limpiar destacado después de 2 segundos y generar nueva nota
        setTimeout(() => {
          setHighlightedPositions([]);
          setGameState(prev => ({
            ...prev,
            currentNote: getRandomNote()
          }));
        }, 2000);
      } else {
        // Destacar temporalmente la posición incorrecta
        setHighlightedPositions([{ string: stringIndex, fret: fret }]);
        setTimeout(() => {
          setHighlightedPositions([]);
        }, 1000);
      }
    } else {
      // Modo exploración: destacar todas las posiciones con la misma nota
      const allNotes = getAllNotesOnFretboard();
      const sameNotePositions = allNotes
        .filter(pos => pos.note === note)
        .map(pos => ({ string: pos.string, fret: pos.fret }));
      
      setHighlightedPositions(sameNotePositions);
      
      // Limpiar destacado después de 3 segundos
      setTimeout(() => {
        setHighlightedPositions([]);
      }, 3000);
    }
  }, [gameState.mode, gameState.currentNote]);

  const handleModeChange = useCallback((mode: 'exploration' | 'quiz') => {
    setGameState(prev => ({
      ...prev,
      mode,
      currentNote: mode === 'quiz' ? getRandomNote() : prev.currentNote
    }));
    setHighlightedPositions([]);
    setLastClickedNote('');
  }, []);

  const handleNewQuestion = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      currentNote: getRandomNote()
    }));
    setHighlightedPositions([]);
    setLastClickedNote('');
  }, []);

  const handleToggleNotes = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      showAllNotes: !prev.showAllNotes
    }));
  }, []);

  const handleResetScore = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      score: 0,
      attempts: 0,
      currentNote: getRandomNote()
    }));
    setHighlightedPositions([]);
    setLastClickedNote('');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <GameInterface
          gameState={gameState}
          onModeChange={handleModeChange}
          onNewQuestion={handleNewQuestion}
          onToggleNotes={handleToggleNotes}
          onResetScore={handleResetScore}
          lastClickedNote={lastClickedNote}
        />
        
        <div className="mt-8">
          <GuitarNeck
            gameState={gameState}
            onFretClick={handleFretClick}
            highlightedPositions={highlightedPositions}
          />
        </div>

        <div className="mt-8 text-center text-gray-600">
          <h3 className="text-lg font-semibold mb-2">Cómo usar:</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="bg-white p-4 rounded-lg shadow">
              <strong className="text-blue-600">Modo Exploración:</strong> 
              <p>Haz clic en cualquier posición del diapasón para ver qué nota es. Se destacarán todas las posiciones con la misma nota.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <strong className="text-green-600">Modo Práctica:</strong> 
              <p>Se te mostrará una nota y debes encontrar todas sus posiciones en el diapasón. ¡Perfecto para memorizar!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;