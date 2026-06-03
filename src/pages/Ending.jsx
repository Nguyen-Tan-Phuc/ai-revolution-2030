import { Link } from 'react-router-dom';
import AcademicConclusion from '../components/AcademicConclusion.jsx';
import EndingCard from '../components/EndingCard.jsx';
import FactionSupport from '../components/FactionSupport.jsx';
import NationalProfile from '../components/NationalProfile.jsx';
import StatCard from '../components/StatCard.jsx';
import { getEnding, getSavedGame, getStatEntries } from '../utils/gameLogic.js';

export default function Ending() {
  const game = getSavedGame();
  const ending = getEnding(game.stats, game.factions);
  const statEntries = getStatEntries(game.stats);

  if (!game.isComplete) {
    return (
      <section className="mx-auto max-w-2xl rounded-lg border border-cyan-300/20 bg-slate-950/75 p-7 text-center">
        <h1 className="text-3xl font-black text-white">Lịch sử vẫn đang mở.</h1>
        <p className="mt-3 text-slate-300">Hãy hoàn thành đủ 8 lượt trước khi hình thái xã hội cuối cùng được gọi tên.</p>
        <Link
          to="/policies"
          className="mt-6 inline-flex rounded-lg bg-cyan-300 px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-black"
        >
          Tiếp tục
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <EndingCard ending={ending} />
      <NationalProfile game={game} ending={ending} />
      <AcademicConclusion ending={ending} stats={game.stats} factions={game.factions} />
      <FactionSupport factions={game.factions} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statEntries.map((stat) => (
          <StatCard key={stat.key} {...stat} />
        ))}
      </div>
    </section>
  );
}
