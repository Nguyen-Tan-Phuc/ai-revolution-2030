import { motion } from 'framer-motion';

const colorMap = {
  cyan: 'from-cyan-300 to-cyan-500',
  violet: 'from-violet-300 to-fuchsia-500',
  emerald: 'from-emerald-300 to-teal-500',
  amber: 'from-amber-200 to-orange-400',
  rose: 'from-rose-300 to-red-500',
  sky: 'from-sky-300 to-blue-500',
  pink: 'from-pink-300 to-fuchsia-500',
  indigo: 'from-indigo-300 to-violet-500',
  lime: 'from-lime-200 to-green-400',
};

export default function ProgressBar({ value, color = 'cyan' }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full border border-white/10 bg-white/10">
      <motion.div
        className={`h-full rounded-full bg-gradient-to-r ${colorMap[color] || colorMap.cyan} shadow-[0_0_18px_rgba(34,211,238,0.45)]`}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      />
    </div>
  );
}
