import { motion } from 'framer-motion';
import { Activity, Newspaper } from 'lucide-react';
import { statMeta } from '../data/policies.js';

const getDominantChange = (entry, previousEntry) => {
  if (!previousEntry) return 'Điều kiện khởi đầu';

  const strongest = Object.keys(statMeta)
    .map((key) => ({
      key,
      delta: entry.stats[key] - previousEntry.stats[key],
    }))
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))[0];

  if (!strongest || strongest.delta === 0) return 'Chỉ số ổn định';
  return `${strongest.delta > 0 ? '+' : ''}${strongest.delta} ${statMeta[strongest.key].label}`;
};

export default function HistoricalTimeline({ history }) {
  return (
    <section className="rounded-lg border border-cyan-300/15 bg-slate-950/75 p-5 shadow-[0_0_32px_rgba(34,211,238,0.1)]">
      <div className="mb-6 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
          <Activity size={21} />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">Timeline 2030-2038</p>
          <h2 className="text-2xl font-black text-white">Bản đồ lịch sử của nền cộng hòa</h2>
        </div>
      </div>

      <div className="relative">
        <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-cyan-300 via-violet-300 to-transparent md:left-1/2" />
        <div className="space-y-5">
          {history.map((entry, index) => {
            const previous = history[index - 1];
            const dominantChange = getDominantChange(entry, previous);
            const isEvent = entry.policy.startsWith('Sự kiện:');

            return (
              <motion.article
                key={`${entry.turn}-${entry.policy}-${index}`}
                className={`relative ml-10 rounded-lg border p-4 md:w-[calc(50%-1.5rem)] ${
                  index % 2 === 0 ? 'md:ml-0 md:mr-auto' : 'md:ml-auto'
                } ${
                  isEvent
                    ? 'border-rose-300/25 bg-rose-300/5'
                    : 'border-cyan-300/18 bg-white/[0.04]'
                }`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div
                  className={`absolute -left-[2.15rem] top-5 grid h-5 w-5 place-items-center rounded-full border border-cyan-200 bg-black shadow-[0_0_18px_rgba(34,211,238,0.8)] ${
                    index % 2 === 0 ? 'md:left-auto md:right-[-2.35rem]' : 'md:left-[-2.35rem]'
                  }`}
                />
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-cyan-300 px-2 py-1 font-mono text-xs font-black text-black">
                    {entry.year}
                  </span>
                  <span className="rounded-md border border-white/10 px-2 py-1 font-mono text-xs text-slate-300">
                    Lượt {entry.turn}
                  </span>
                  {isEvent && (
                    <span className="rounded-md border border-rose-300/25 bg-rose-300/10 px-2 py-1 text-xs font-bold text-rose-100">
                      Event
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white">{entry.policy}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{entry.consequence}</p>
                <p className="mt-3 rounded-md border border-cyan-300/15 bg-cyan-300/5 p-3 text-xs leading-5 text-cyan-50">
                  {entry.news}
                </p>
                <div className="mt-4 flex items-center gap-2 rounded-md border border-white/10 bg-black/30 p-3">
                  <Newspaper size={16} className="shrink-0 text-cyan-200" />
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                    Chỉ số nổi bật: <span className="text-cyan-100">{dominantChange}</span>
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
