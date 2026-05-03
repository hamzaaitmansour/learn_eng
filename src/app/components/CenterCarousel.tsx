import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2 } from 'lucide-react';

interface Word {
  word: string;
  definition: string;
  example: string;
  audioUrl?: string;
}

interface CenterCarouselProps {
  words: Word[];
}

export function CenterCarousel({ words }: CenterCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentWord = words[currentIndex];
  const prevIndex = currentIndex > 0 ? currentIndex - 1 : words.length - 1;
  const nextIndex = currentIndex < words.length - 1 ? currentIndex + 1 : 0;

  const goToPrevious = () => {
    setCurrentIndex(prevIndex);
    setShowExplanation(false);
  };

  const goToNext = () => {
    setCurrentIndex(nextIndex);
    setShowExplanation(false);
  };

  const speakExample = () => {
    if (!('speechSynthesis' in window)) {
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentWord.example);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    window.speechSynthesis.speak(utterance);
  };

  const toggleExampleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      return;
    }

    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      return;
    }

    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsSpeaking(true);
      return;
    }

    speakExample();
  };

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  return (
    <div className="relative flex items-center justify-center gap-4 py-4">
      <button
        onClick={goToPrevious}
        className="w-10 h-10 rounded-full bg-white hover:bg-gray-50 shadow-md hover:shadow-lg flex items-center justify-center transition-all z-10"
      >
        <ChevronLeft className="text-gray-600" size={20} />
      </button>

      <div className="flex items-center gap-4 relative">
        <div
          onClick={goToPrevious}
          className="cursor-pointer bg-white rounded-2xl p-4 shadow-sm opacity-40 hover:opacity-60 transition-all transform scale-75"
        >
          <h3 className="text-xl font-bold text-gray-800 text-center">{words[prevIndex].word}</h3>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-2xl min-w-[380px] transform scale-100 transition-all">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-purple-600 text-center mb-2">
            Word {currentIndex + 1} / {words.length}
          </p>
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-4">{currentWord.word}</h3>

          <div className="flex justify-center mb-3">
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full transition-colors shadow-md text-sm"
            >
              {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
            </button>
          </div>

          {showExplanation && (
            <div className="space-y-3 animate-fadeIn">
              <div>
                <p className="text-xs font-semibold text-purple-600 mb-1">Definition:</p>
                <p className="text-sm text-gray-700 leading-relaxed">{currentWord.definition}</p>
              </div>
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-purple-600 mb-1">Example:</p>
                    <p className="text-sm text-gray-600 italic">"{currentWord.example}"</p>
                  </div>
                  <button
                    onClick={toggleExampleSpeech}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors flex-shrink-0 mt-4 ${
                      isSpeaking ? 'bg-purple-700 hover:bg-purple-800' : 'bg-purple-100 hover:bg-purple-200'
                    }`}
                    title={isSpeaking && !isPaused ? 'Pause example' : isPaused ? 'Resume example' : 'Hear example'}
                  >
                    {isSpeaking && !isPaused ? (
                      <Pause className="text-white" size={16} />
                    ) : (
                      <Play className="text-purple-600 ml-0.5" size={14} />
                    )}
                  </button>
                </div>
                {isSpeaking && (
                  <p className="text-xs font-semibold text-purple-600">Speaking example...</p>
                )}
              </div>
            </div>
          )}
        </div>

        <div
          onClick={goToNext}
          className="cursor-pointer bg-white rounded-2xl p-4 shadow-sm opacity-40 hover:opacity-60 transition-all transform scale-75"
        >
          <h3 className="text-xl font-bold text-gray-800 text-center">{words[nextIndex].word}</h3>
        </div>
      </div>

      <button
        onClick={goToNext}
        className="w-10 h-10 rounded-full bg-white hover:bg-gray-50 shadow-md hover:shadow-lg flex items-center justify-center transition-all z-10"
      >
        <ChevronRight className="text-gray-600" size={20} />
      </button>

      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {words.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              setShowExplanation(false);
            }}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-purple-600 w-6'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
