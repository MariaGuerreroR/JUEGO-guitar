import React from 'react';
import { GameState } from '../types';
import { noteColors } from '../utils/guitarNotes';
import { Music, Target, Eye, RotateCcw, Trophy } from 'lucide-react';

interface GameInterfaceProps {
  gameState: GameState;
  onModeChange: (mode: 'exploration' | 'quiz') => void;
  onNewQuestion: () => void;
  onToggleNotes: () => void;
  onResetScore: () => void;
  lastClickedNote?: string;
}

const GameInterface: React.FC<GameInterfaceProps> = ({
  gameState,
  onModeChange,
  onNewQuestion,
  onToggleNotes,
  onResetScore,
  lastClickedNote
}) => {
  const accuracy = gameState.attempts > 0 ? Math.round((gameState.score / gameState.attempts) * 100) : 0;

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
          <Music className="text-purple-600" size={40} />
          Aprende el Diapasón de Guitarra
        </h1>
        <p className="text-gray-600">
          Domina las notas del diapasón con práctica interactiva
        </p>
      </div>

      {/* Controles del juego */}
      <div className="flex flex-wrap gap-4 justify-center mb-6">
        <button
          onClick={() => onModeChange('exploration')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            gameState.mode === 'exploration'
              ? 'bg-blue-500 text-white shadow-lg transform scale-105'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Eye size={20} />
          Exploración
        </button>
        
        <button
          onClick={() => onModeChange('quiz')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            gameState.mode === 'quiz'
              ? 'bg-green-500 text-white shadow-lg transform scale-105'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Target size={20} />
          Práctica
        </button>

        <button
          onClick={onToggleNotes}
          className="flex items-center gap-2 px-6 py-3 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition-all duration-200"
        >
          <Music size={20} />
          {gameState.showAllNotes ? 'Ocultar Notas' : 'Mostrar Notas'}
        </button>
      </div>

      {/* Área de juego */}
      {gameState.mode === 'quiz' && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6">
          <div className="text-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Encuentra la nota:
            </h2>
            <div 
              className="inline-block text-6xl font-bold text-white px-8 py-4 rounded-lg shadow-lg"
              style={{ backgroundColor: noteColors[gameState.currentNote] }}
            >
              {gameState.currentNote}
            </div>
          </div>
          
          <div className="flex justify-center gap-4">
            <button
              onClick={onNewQuestion}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-lg font-semibold hover:bg-indigo-600 transition-all duration-200"
            >
              <RotateCcw size={20} />
              Nueva Nota
            </button>
          </div>
        </div>
      )}

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <Trophy className="mx-auto mb-2 text-green-600" size={24} />
          <div className="text-2xl font-bold text-green-700">{gameState.score}</div>
          <div className="text-green-600 text-sm">Aciertos</div>
        </div>
        
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <Target className="mx-auto mb-2 text-blue-600" size={24} />
          <div className="text-2xl font-bold text-blue-700">{gameState.attempts}</div>
          <div className="text-blue-600 text-sm">Intentos</div>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg text-center">
          <Music className="mx-auto mb-2 text-purple-600" size={24} />
          <div className="text-2xl font-bold text-purple-700">{accuracy}%</div>
          <div className="text-purple-600 text-sm">Precisión</div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <button
            onClick={onResetScore}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-200"
          >
            <RotateCcw size={16} />
            Reiniciar
          </button>
        </div>
      </div>

      {/* Feedback */}
      {lastClickedNote && gameState.mode === 'exploration' && (
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <p className="text-lg">
            Hiciste clic en la nota: 
            <span 
              className="inline-block ml-2 px-3 py-1 rounded-lg text-white font-bold"
              style={{ backgroundColor: noteColors[lastClickedNote] }}
            >
              {lastClickedNote}
            </span>
          </p>
        </div>
      )}

      {/* Leyenda de colores */}
      <div className="mt-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
          Colores de las Notas
        </h3>
        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-2">
          {Object.entries(noteColors).map(([note, color]) => (
            <div key={note} className="text-center">
              <div 
                className="w-12 h-12 rounded-lg mx-auto mb-2 shadow-md flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: color }}
              >
                {note}
              </div>
              <div className="text-xs text-gray-600">{note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GameInterface;