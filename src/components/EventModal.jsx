import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { statMeta } from '../data/policies.js';

export default function EventModal({ event, onChoose }) {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/78 px-4 backdrop-blur-sm">
      <motion.section
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-rose-300/30 bg-slate-950 p-5 shadow-[0_0_60px_rgba(244,63,94,0.22)]"
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
      >
        <div className="mb-5 flex items-start gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-rose-300/30 bg-rose-300/10 text-rose-200">
            <AlertTriangle />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-rose-200">Sự kiện xã hội</p>
            <h2 className="mt-1 text-3xl font-black text-white">{event.title}</h2>
            <p className="mt-3 leading-7 text-slate-300">{event.description}</p>
            <p className="mt-3 rounded-md border border-cyan-300/15 bg-cyan-300/10 p-3 text-sm leading-6 text-cyan-50">
              {event.theory}
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {event.choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => onChoose(event.id, choice.id)}
              className="rounded-lg border border-white/10 bg-white/5 p-4 text-left transition hover:border-cyan-300/45 hover:bg-cyan-300/10"
            >
              <h3 className="text-lg font-bold text-white">{choice.label}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{choice.result}</p>
              <div className="mt-4 space-y-1 text-xs text-slate-400">
                {Object.entries(choice.effects).map(([key, value]) => (
                  <p key={key} className={value > 0 ? 'text-emerald-200' : 'text-rose-200'}>
                    {value > 0 ? '+' : ''}
                    {value} {statMeta[key].label}
                  </p>
                ))}
              </div>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-5 text-violet-100">{choice.theory}</p>
            </button>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
