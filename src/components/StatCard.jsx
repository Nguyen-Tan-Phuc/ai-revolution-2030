import { motion } from 'framer-motion';
import ProgressBar from './ProgressBar.jsx';

export default function StatCard({ label, description, value, color }) {
  return (
    <motion.article
      className="rounded-lg border border-cyan-300/15 bg-slate-950/70 p-5 shadow-[0_0_28px_rgba(34,211,238,0.08)] backdrop-blur"
      whileHover={{ y: -4, borderColor: 'rgba(34,211,238,0.45)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">{label}</h3>
          <p className="mt-1 text-sm text-slate-400">{description}</p>
        </div>
        <span className="font-mono text-2xl font-bold text-cyan-200">{value}</span>
      </div>
      <ProgressBar value={value} color={color} />
    </motion.article>
  );
}
