import { motion } from 'framer-motion';
import { UsersRound } from 'lucide-react';
import ProgressBar from './ProgressBar.jsx';
import { getFactionEntries } from '../utils/gameLogic.js';

export default function FactionSupport({ factions }) {
  const entries = getFactionEntries(factions);

  return (
    <motion.section
      className="rounded-lg border border-cyan-300/15 bg-slate-950/75 p-5 shadow-[0_0_32px_rgba(34,211,238,0.1)]"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
          <UsersRound size={21} />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">Quần chúng nhân dân</p>
          <h2 className="text-xl font-black text-white">Mức ủng hộ của các phe xã hội</h2>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {entries.map((faction) => (
          <div key={faction.key} className="rounded-md border border-white/10 bg-white/5 p-4">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-white">{faction.label}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">{faction.description}</p>
              </div>
              <span className="font-mono text-lg font-black text-cyan-100">{faction.value}%</span>
            </div>
            <ProgressBar value={faction.value} color={faction.color} />
          </div>
        ))}
      </div>
    </motion.section>
  );
}
