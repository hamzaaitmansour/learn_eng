export function StudyIllustration() {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full relative z-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="150" cy="80" r="30" fill="#FCD34D" />

        <ellipse cx="150" cy="120" rx="25" ry="35" fill="#fff" />

        <rect x="125" y="150" width="50" height="80" rx="10" fill="#6366F1" />

        <line x1="125" y1="170" x2="95" y2="190" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <line x1="175" y1="170" x2="205" y2="190" stroke="#fff" strokeWidth="8" strokeLinecap="round" />

        <rect x="85" y="185" width="15" height="35" rx="5" fill="#fff" />
        <rect x="200" y="185" width="15" height="35" rx="5" fill="#fff" />

        <line x1="125" y1="230" x2="110" y2="280" stroke="#6366F1" strokeWidth="10" strokeLinecap="round" />
        <line x1="175" y1="230" x2="190" y2="280" stroke="#6366F1" strokeWidth="10" strokeLinecap="round" />

        <rect x="180" y="185" width="60" height="40" rx="5" fill="#E5E7EB" />
        <rect x="185" y="190" width="50" height="30" rx="3" fill="#fff" />

        <rect x="170" y="140" width="60" height="4" rx="2" fill="#FCD34D" />

        <circle cx="140" cy="95" r="3" fill="#1F2937" />
        <circle cx="160" cy="95" r="3" fill="#1F2937" />
        <path d="M 145 105 Q 150 108 155 105" stroke="#1F2937" strokeWidth="2" fill="none" strokeLinecap="round" />

        <path d="M 120 75 Q 125 70 135 72" stroke="#1F2937" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 180 75 Q 175 70 165 72" stroke="#1F2937" strokeWidth="3" fill="none" strokeLinecap="round" />

        <rect x="100" y="240" width="80" height="4" rx="2" fill="#FCD34D" />
        <rect x="105" y="235" width="70" height="3" rx="1.5" fill="#FCD34D" opacity="0.5" />
      </svg>
    </div>
  );
}
