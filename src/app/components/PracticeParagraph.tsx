import { useEffect, useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface PracticeParagraphProps {
  text: string;
  audioUrl?: string;
}

export function PracticeParagraph({ text, audioUrl }: PracticeParagraphProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const speakText = () => {
    if (!('speechSynthesis' in window)) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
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

  const toggleSpeech = () => {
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

    speakText();
  };

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-bold text-gray-800">Practice Paragraph</h3>
          {isSpeaking && (
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse" />
              Listening
            </span>
          )}
        </div>
        <button
          onClick={toggleSpeech}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-md ${isSpeaking ? 'bg-purple-700 hover:bg-purple-800' : 'bg-purple-600 hover:bg-purple-700'}`}
          title={isSpeaking && !isPaused ? 'Pause' : isPaused ? 'Resume' : 'Hear paragraph'}
        >
          {isSpeaking && !isPaused ? (
            <Pause className="text-white" size={20} />
          ) : (
            <Play className="text-white ml-0.5" size={18} />
          )}
        </button>
      </div>
      <p className="text-gray-700 text-sm leading-relaxed">{text}</p>
    </div>
  );
}
