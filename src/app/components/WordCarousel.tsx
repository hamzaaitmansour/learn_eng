import { useRef } from 'react';
import Slider from 'react-slick';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WordCard } from './WordCard';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface Word {
  word: string;
  definition: string;
  example: string;
  audioUrl?: string;
}

interface WordCarouselProps {
  words: Word[];
}

export function WordCarousel({ words }: WordCarouselProps) {
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="relative">
      <Slider ref={sliderRef} {...settings}>
        {words.map((word, index) => (
          <div key={index} className="px-2">
            <WordCard {...word} />
          </div>
        ))}
      </Slider>

      <button
        onClick={() => sliderRef.current?.slickPrev()}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all z-10"
      >
        <ChevronLeft className="text-purple-600" size={24} />
      </button>

      <button
        onClick={() => sliderRef.current?.slickNext()}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all z-10"
      >
        <ChevronRight className="text-purple-600" size={24} />
      </button>
    </div>
  );
}
