import { motion } from 'framer-motion';
import { Bot, FileText, Medal, TrendingUp } from 'lucide-react';
import { factionMeta, statMeta } from '../data/policies.js';
import { getAdvisorMessages } from './AIAdvisor.jsx';

const getTopImpacts = (history) =>
  history
    .slice(1)
    .map((entry, index) => {
      const previous = history[index];
      const impact = Object.keys(statMeta).reduce(
        (sum, key) => sum + Math.abs((entry.stats[key] || 0) - (previous.stats[key] || 0)),
        0
      );

      return {
        label: entry.policy,
        year: entry.year,
        impact,
        consequence: entry.consequence,
      };
    })
    .sort((a, b) => b.impact - a.impact)
    .slice(0, 3);

export default function NationalProfile({ game, ending }) {
  const topImpacts = getTopImpacts(game.history);
  const advisorReport = getAdvisorMessages(game.stats).slice(0, 3);

  return (
    <motion.section
      className="rounded-lg border border-cyan-300/20 bg-slate-950/80 p-5 shadow-[0_0_42px_rgba(34,211,238,0.14)]"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
          <FileText />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">Hồ sơ quốc gia</p>
          <h2 className="text-3xl font-black text-white">{ending.title}</h2>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-lg border border-violet-300/15 bg-violet-300/5 p-4">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp size={19} className="text-violet-200" />
            <h3 className="font-bold text-white">Chỉ số cuối</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.entries(statMeta).map(([key, meta]) => (
              <div key={key} className="rounded-md border border-white/10 bg-black/25 p-3">
                <p className="text-xs text-slate-400">{meta.label}</p>
                <p className="mt-1 font-mono text-2xl font-black text-cyan-100">{game.stats[key]}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg border border-cyan-300/15 bg-cyan-300/5 p-4">
            <h3 className="font-bold text-white">Ủng hộ phe phái cuối kỳ</h3>
            <div className="mt-3 space-y-2">
              {Object.entries(factionMeta).map(([key, meta]) => (
                <div key={key} className="flex items-center justify-between rounded-md border border-white/10 bg-black/25 px-3 py-2">
                  <span className="text-sm text-slate-300">{meta.label}</span>
                  <span className="font-mono font-black text-cyan-100">{game.factions[key]}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-lg border border-amber-300/15 bg-amber-300/5 p-4">
            <div className="mb-4 flex items-center gap-2">
              <Medal size={19} className="text-amber-200" />
              <h3 className="font-bold text-white">3 quyết định ảnh hưởng mạnh nhất</h3>
            </div>
            <div className="space-y-3">
              {topImpacts.map((item, index) => (
                <div key={`${item.label}-${index}`} className="rounded-md border border-white/10 bg-black/25 p-3">
                  <p className="font-semibold text-white">
                    #{index + 1} · {item.year} · {item.label}
                  </p>
                  <p className="mt-1 text-xs text-cyan-100">Tổng dao động chỉ số: {item.impact}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.consequence}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-cyan-300/15 bg-cyan-300/5 p-4">
            <div className="mb-4 flex items-center gap-2">
              <Bot size={19} className="text-cyan-200" />
              <h3 className="font-bold text-white">Báo cáo của AI Advisor</h3>
            </div>
            <div className="space-y-2">
              {advisorReport.map((message) => (
                <p key={message} className="rounded-md border border-white/10 bg-black/25 p-3 text-sm leading-6 text-slate-300">
                  {message}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
