import { LayoutDashboard, BookOpen, Settings } from 'lucide-react';

export function Sidebar() {
  return (
    <div className="w-24 h-full bg-gradient-to-b from-purple-700 to-purple-900 rounded-3xl p-6 flex flex-col items-center gap-8">
      <div className="text-white text-center">
        <div className="text-2xl font-bold mb-1">CRO</div>
        <div className="text-xs opacity-80">Learn</div>
      </div>

      <nav className="flex-1 flex flex-col gap-6 mt-8">
        <button className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
            <LayoutDashboard size={24} />
          </div>
          <span className="text-xs">Dashboard</span>
        </button>

        <button className="flex flex-col items-center gap-2 text-white">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <BookOpen size={24} />
          </div>
          <span className="text-xs">Study Course</span>
        </button>

        <button className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
            <Settings size={24} />
          </div>
          <span className="text-xs">Admin Panel</span>
        </button>
      </nav>
    </div>
  );
}
