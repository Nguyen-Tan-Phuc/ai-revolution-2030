import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import EventModal from '../components/EventModal.jsx';
import FutureNews from '../components/FutureNews.jsx';
import PolicyCard from '../components/PolicyCard.jsx';
import { policies } from '../data/policies.js';
import {
  applyPolicy,
  getPendingEvent,
  getSavedGame,
  getYearForTurn,
  MAX_TURNS,
  resolveEventChoice,
} from '../utils/gameLogic.js';

export default function Policies() {
  const navigate = useNavigate();
  const [game, setGame] = useState(getSavedGame);
  const [selectedMessage, setSelectedMessage] = useState('');
  const pendingEvent = getPendingEvent(game);

  if (game.isComplete) {
    return <Navigate to="/ending" replace />;
  }

  const handleSelect = (policyId) => {
    const nextGame = applyPolicy(game, policyId);
    setGame(nextGame);
    setSelectedMessage(nextGame.lastMessage);

    if (nextGame.isComplete) {
      setTimeout(() => navigate('/ending'), 900);
    }
  };

  const handleEventChoice = (eventId, choiceId) => {
    const nextGame = resolveEventChoice(game, eventId, choiceId);
    setGame(nextGame);
    setSelectedMessage(nextGame.lastMessage);

    if (nextGame.isComplete) {
      setTimeout(() => navigate('/ending'), 900);
    }
  };

  return (
    <section>
      {pendingEvent && <EventModal event={pendingEvent} onChoose={handleEventChoice} />}

      <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-violet-200">Phòng chính sách</p>
          <h1 className="mt-2 text-4xl font-black text-white sm:text-5xl">Chọn một chính sách</h1>
          <p className="mt-3 max-w-3xl text-slate-300">
            Mỗi lượt tương ứng một năm. Sau mỗi 2 lượt, một sự kiện xã hội sẽ xuất hiện và buộc bạn xử lý mâu thuẫn mới.
          </p>
        </div>
        <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-cyan-100">
          <span className="font-mono text-lg">Lượt {game.turn + 1}</span>
          <span className="font-mono text-slate-300"> / {MAX_TURNS}</span>
          <span className="ml-3 font-mono text-cyan-100">Năm {getYearForTurn(game.turn + 1)}</span>
        </div>
      </div>

      <div className="mb-6">
        <FutureNews message={game.lastNews} />
      </div>

      <AnimatePresence>
        {selectedMessage && (
          <motion.div
            className="mb-6 rounded-lg border border-cyan-300/25 bg-cyan-300/10 p-4 text-cyan-50"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">Hệ quả tức thời</p>
            <p className="mt-2 text-slate-200">{selectedMessage}</p>
            <Link
              to="/dashboard"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-white hover:text-cyan-200"
            >
              Xem bảng điều khiển
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {policies.map((policy) => (
          <PolicyCard key={policy.id} policy={policy} disabled={Boolean(pendingEvent)} onSelect={handleSelect} />
        ))}
      </div>
    </section>
  );
}
