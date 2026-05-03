import { useState } from 'react';
import { Volume2, ChevronDown, ChevronUp } from 'lucide-react';

interface WordCardProps {
  word: string;
  definition: string;
  example: string;
  audioUrl?: string;
}

export function WordCard({ word, definition, example, audioUrl }: WordCardProps) {
  const [showExplanation, setShowExplanation] = useState(false);

  const playAudio = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-purple-50/50 rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow border border-purple-100">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-2xl font-bold text-gray-800">{word}</h3>
        <button
          onClick={playAudio}
          className="w-9 h-9 rounded-full bg-purple-100 hover:bg-purple-200 flex items-center justify-center transition-colors"
        >
          <Volume2 className="text-purple-600" size={18} />
        </button>
      </div>

      <button
        onClick={() => setShowExplanation(!showExplanation)}
        className="w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full transition-colors text-sm flex items-center justify-center gap-2"
      >
        {showExplanation ? (
          <>
            Hide <ChevronUp size={16} />
          </>
        ) : (
          <>
            Show <ChevronDown size={16} />
          </>
        )}
      </button>

      {showExplanation && (
        <div className="mt-3 space-y-3 animate-fadeIn">
          <div>
            <p className="text-xs font-semibold text-purple-600 mb-1">Definition:</p>
            <p className="text-sm text-gray-700">{definition}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-purple-600 mb-1">Example:</p>
            <p className="text-sm text-gray-600 italic">"{example}"</p>
          </div>
        </div>
      )}
    </div>
  );
}
