import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, BookOpen, BrainCircuit, Gauge, GitBranch, Home, RotateCcw, ScrollText } from 'lucide-react';
import { resetGame } from '../utils/gameLogic.js';

const navItems = [
  { to: '/', label: 'Trang chủ', icon: Home },
  { to: '/guide', label: 'Hướng dẫn', icon: BookOpen },
  { to: '/revolution-analysis', label: 'Phân tích', icon: BrainCircuit },
  { to: '/social-dynamics', label: 'Động lực', icon: GitBranch },
  { to: '/dashboard', label: 'Bảng điều khiển', icon: Gauge },
  { to: '/policies', label: 'Chính sách', icon: ScrollText },
  { to: '/statistics', label: 'Thống kê', icon: BarChart3 },
];

export default function Navbar() {
  const navigate = useNavigate();

  const handleReset = () => {
    resetGame();
    navigate('/');
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-cyan-300/15 bg-black/75 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="min-w-0 font-black uppercase tracking-[0.14em] text-cyan-100"
          aria-label="AI Revolution 2030"
        >
          <span className="hidden sm:inline">AI Revolution 2030</span>
        </Link>
        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-md px-3 text-sm font-semibold transition ${
                    isActive ? 'bg-cyan-300 text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
                aria-label={item.label}
                title={item.label}
              >
                <Icon size={17} />
                <span className="hidden xl:inline">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-lg border border-rose-300/30 px-3 text-sm font-semibold text-rose-100 transition hover:bg-rose-300 hover:text-black"
          aria-label="Chơi lại"
          title="Chơi lại"
        >
          <RotateCcw size={17} />
          <span className="hidden lg:inline">Chơi lại</span>
        </button>
      </nav>
    </header>
  );
}
