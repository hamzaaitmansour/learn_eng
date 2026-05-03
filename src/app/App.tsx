import { useState, useEffect } from 'react';
import { BarChart3, CircleUserRound, Home, Search, Sparkles } from 'lucide-react';
import { CenterCarousel } from './components/CenterCarousel';
import { PracticeParagraph } from './components/PracticeParagraph';
import { StudyIllustration } from './components/StudyIllustration';

interface DayData {
  title: string;
  words: Array<{
    word: string;
    definition: string;
    example: string;
    audioUrl?: string;
  }>;
  paragraph: string;
  paragraphAudioUrl?: string;
}

interface RawDayData {
  title?: string;
  words?: DayData['words'];
  items?: Array<{
    word: string;
    explaination?: string;
    explanation?: string;
    usage?: string;
    example?: string;
    audioUrl?: string;
  }>;
  paragraph?: string;
  closing_paragraph?: string;
  paragraphAudioUrl?: string;
}

const normalizeDayData = (raw: RawDayData): DayData => {
  if (Array.isArray(raw.words)) {
    return {
      title: raw.title || 'What do you hear?',
      words: raw.words,
      paragraph: raw.paragraph || raw.closing_paragraph || '',
      paragraphAudioUrl: raw.paragraphAudioUrl,
    };
  }

  const words = Array.isArray(raw.items)
    ? raw.items.map((item) => ({
        word: item.word,
        definition: item.explaination || item.explanation || '',
        example: item.usage || item.example || '',
        audioUrl: item.audioUrl,
      }))
    : [];

  return {
    title: raw.title || 'What do you hear?',
    words,
    paragraph: raw.paragraph || raw.closing_paragraph || '',
    paragraphAudioUrl: raw.paragraphAudioUrl,
  };
};

const defaultData: DayData = {
  title: "What do you hear?",
  words: [
    {
      word: "Mother",
      definition: "A female parent; a woman who has given birth to or raised a child.",
      example: "My mother taught me how to cook when I was young."
    },
    {
      word: "Brother",
      definition: "A male sibling; a boy or man who shares one or both parents with another person.",
      example: "My brother and I used to play basketball every weekend."
    },
    {
      word: "Sister",
      definition: "A female sibling; a girl or woman who shares one or both parents with another person.",
      example: "My sister is studying computer science at university."
    },
    {
      word: "Father",
      definition: "A male parent; a man who has fathered or raised a child.",
      example: "My father works as a software engineer."
    }
  ],
  paragraph: "My family is very important to me. My mother and father always support my dreams. I have one brother and one sister. My brother is older than me, and my sister is younger. We all live together in a happy home."
};

export default function App() {
  const [dayNumber, setDayNumber] = useState('1');
  const [currentDay, setCurrentDay] = useState<DayData>(defaultData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadDay = async (day: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/data/day${day}.json`);
      if (!response.ok) {
        throw new Error('Day not found');
      }
      const data = (await response.json()) as RawDayData;
      setCurrentDay(normalizeDayData(data));
    } catch (err) {
      setError(`Day ${day} not available. Showing Day 1.`);
      setCurrentDay(defaultData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDay('1');
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (dayNumber) {
      loadDay(dayNumber);
    }
  };

  const playTitleAudio = () => {
    console.log('Playing title audio...');
  };

  return (
    <div className="size-full overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#efe6ff]">
      <div className="h-full flex p-4 gap-4">
        <aside className="w-[96px] shrink-0 rounded-[28px] bg-gradient-to-b from-[#5b14d9] via-[#4d11c4] to-[#3e0f9d] shadow-[0_24px_60px_rgba(77,17,196,0.28)] border border-white/10 flex flex-col items-center py-5">
          <div className="w-14 h-14 rounded-2xl bg-white/12 border border-white/15 flex items-center justify-center text-white font-bold text-lg mb-7">
            EN
          </div>

          <nav className="flex flex-1 flex-col items-center gap-4 w-full">
            <button className="w-12 h-12 rounded-2xl bg-white/12 border border-white/15 flex items-center justify-center text-white/95 hover:bg-white/18 transition-colors" aria-label="Home">
              <Home size={20} />
            </button>
            <button className="w-12 h-12 rounded-2xl bg-white/8 border border-white/10 flex items-center justify-center text-white/80 hover:bg-white/14 transition-colors" aria-label="Progress">
              <BarChart3 size={20} />
            </button>
            <button className="w-12 h-12 rounded-2xl bg-white/8 border border-white/10 flex items-center justify-center text-white/80 hover:bg-white/14 transition-colors" aria-label="Profile">
              <CircleUserRound size={20} />
            </button>
            <button className="w-12 h-12 rounded-2xl bg-white/8 border border-white/10 flex items-center justify-center text-white/80 hover:bg-white/14 transition-colors" aria-label="Highlights">
              <Sparkles size={20} />
            </button>
          </nav>

          <div className="text-[11px] uppercase tracking-[0.28em] text-white/60 rotate-180 [writing-mode:vertical-rl]">
            Learn
          </div>
        </aside>

        <div className="flex-1 min-w-0 flex flex-col">
          <header className="py-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-2xl font-bold text-gray-800">Joy Vocab</div>
                <div className="text-xs text-gray-500">Day-based learning for business English</div>
              </div>

              <form onSubmit={handleSearch} className="relative w-72 max-w-full">
                <div className="text-xs font-semibold text-gray-500 mb-2 px-1">Day</div>
                <Search className="absolute left-4 top-[42px] -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  value={dayNumber}
                  onChange={(e) => setDayNumber(e.target.value)}
                  placeholder="Day 01 - May 03, 2026"
                  className="w-full pl-12 pr-10 py-3 rounded-2xl bg-white/90 backdrop-blur-sm shadow-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all text-sm text-gray-700 placeholder:text-gray-500"
                />
                <div className="absolute right-4 top-[42px] -translate-y-1/2 text-gray-400 pointer-events-none">⌄</div>
              </form>
            </div>
          </header>

          {error && (
            <p className="text-xs text-amber-600 text-center mb-2">{error}</p>
          )}

          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="flex-1 min-h-0 flex items-center justify-center px-1 pb-2">
              <div className="w-full h-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-center">
                <div className="min-w-0 space-y-4">
                  <CenterCarousel words={currentDay.words} />

                  <PracticeParagraph text={currentDay.paragraph} audioUrl={currentDay.paragraphAudioUrl} />
                </div>

                <div className="hidden lg:flex items-center justify-center h-full">
                  <div className="relative">
                    <div className="absolute -top-16 -right-16 w-48 h-48 bg-yellow-200 rounded-full opacity-30 blur-3xl"></div>
                    <div className="relative w-full max-w-xs">
                      <StudyIllustration />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}