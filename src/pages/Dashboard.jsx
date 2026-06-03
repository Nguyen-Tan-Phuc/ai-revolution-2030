import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock3 } from 'lucide-react';
import AIAdvisor from '../components/AIAdvisor.jsx';
import EventModal from '../components/EventModal.jsx';
import FactionSupport from '../components/FactionSupport.jsx';
import FutureNews from '../components/FutureNews.jsx';
import StatCard from '../components/StatCard.jsx';
import {
  getPendingEvent,
  getSavedGame,
  getStatEntries,
  getYearForTurn,
  MAX_TURNS,
  resolveEventChoice,
} from '../utils/gameLogic.js';

export default function Dashboard() {
  const [game, setGame] = useState(getSavedGame);
  const pendingEvent = getPendingEvent(game);

  if (game.isComplete) {
    return <Navigate to="/ending" replace />;
  }

  const statEntries = getStatEntries(game.stats);
  const progress = Math.round((game.turn / MAX_TURNS) * 100);
  const currentYear = getYearForTurn(game.turn);

  const handleEventChoice = (eventId, choiceId) => {
    setGame(resolveEventChoice(game, eventId, choiceId));
  };

  return (
    <section className="space-y-7">
      {pendingEvent && <EventModal event={pendingEvent} onChoose={handleEventChoice} />}

      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">Bảng điều khiển quốc gia</p>
          <h1 className="mt-2 text-4xl font-black text-white sm:text-5xl">
            Lượt {game.turn} / {MAX_TURNS} · Năm {currentYear}
          </h1>
          <p className="mt-3 max-w-3xl text-slate-300">{game.lastMessage}</p>
        </div>
        <Link
          to="/policies"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-black transition hover:bg-white"
        >
          Chọn chính sách
          <ArrowRight size={18} />
        </Link>
      </div>

      <FutureNews message={game.lastNews} />

      <div className="rounded-lg border border-white/10 bg-white/5 p-4">
        <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
          <span className="inline-flex items-center gap-2">
            <Clock3 size={17} className="text-cyan-200" />
            Áp lực lịch sử 2030-2038
          </span>
          <span className="font-mono">{progress}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-slate-900">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-violet-300 to-white"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <AIAdvisor stats={game.stats} year={currentYear} />

      <FactionSupport factions={game.factions} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statEntries.map((stat) => (
          <StatCard key={stat.key} {...stat} />
        ))}
      </div>
    </section>
  );
}
