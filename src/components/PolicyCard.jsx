import { motion } from 'framer-motion';
import { statMeta, theoreticalFrame } from '../data/policies.js';

export default function PolicyCard({ policy, disabled, onSelect }) {
  const Icon = policy.icon;
  const positiveEffects = Object.entries(policy.effects).filter(([, value]) => value > 0);
  const negativeEffects = Object.entries(policy.effects).filter(([, value]) => value < 0);

  return (
    <motion.article
      className="flex h-full flex-col rounded-lg border border-violet-300/20 bg-slate-950/75 p-5 shadow-[0_0_32px_rgba(168,85,247,0.12)] backdrop-blur"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: disabled ? 0 : -5, borderColor: 'rgba(34,211,238,0.55)' }}
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
          <Icon size={23} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">{policy.title}</h3>
          <p className="text-sm text-slate-400">{policy.summary}</p>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-md border border-emerald-300/15 bg-emerald-300/5 p-3">
          <p className="mb-2 font-semibold text-emerald-200">Tăng</p>
          <div className="space-y-1 text-slate-300">
            {positiveEffects.map(([key, value]) => (
              <p key={key} className="font-mono">
                +{value} {statMeta[key].label}
              </p>
            ))}
          </div>
        </div>
        <div className="rounded-md border border-rose-300/15 bg-rose-300/5 p-3">
          <p className="mb-2 font-semibold text-rose-200">Giảm</p>
          <div className="space-y-1 text-slate-300">
            {negativeEffects.map(([key, value]) => (
              <p key={key} className="font-mono">
                {value} {statMeta[key].label}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-5 rounded-md border border-cyan-300/15 bg-black/30 p-3">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">Phân tích lý luận</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">{policy.theory}</p>
        <div className="mt-3 space-y-2 text-sm leading-6 text-slate-400">
          {theoreticalFrame.map((point) => (
            <p key={point}>- {point}</p>
          ))}
        </div>
        {policy.temporaryEffect && <p className="mt-2 text-sm text-amber-200">{policy.temporaryEffect}</p>}
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onSelect(policy.id)}
        className="mt-auto rounded-lg border border-cyan-300/40 bg-cyan-300/10 px-4 py-3 text-sm font-bold uppercase tracking-[0.16em] text-cyan-100 transition hover:bg-cyan-300 hover:text-slate-950 disabled:cursor-not-allowed disabled:border-slate-600 disabled:bg-slate-800 disabled:text-slate-500"
      >
        Ban hành chính sách
      </button>
    </motion.article>
  );
}
