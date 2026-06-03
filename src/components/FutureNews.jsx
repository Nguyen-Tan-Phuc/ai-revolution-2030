import { motion } from 'framer-motion';
import { Radio } from 'lucide-react';

export default function FutureNews({ message }) {
  const headline =
    message ||
    'Các tập đoàn AI nắm giữ phần lớn của cải thế giới trong khi nhóm người thừa thãi tiếp tục biểu tình đòi Thuế Robot và UBI.';

  return (
    <motion.article
      className="overflow-hidden rounded-lg border border-cyan-300/25 bg-black/70 shadow-[0_0_28px_rgba(34,211,238,0.12)]"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-3 border-b border-cyan-300/15 bg-cyan-300/10 px-4 py-3">
        <Radio size={18} className="text-cyan-200" />
        <p className="font-mono text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">Bản tin 20:30</p>
      </div>
      <div className="relative px-4 py-4">
        <motion.p
          className="text-sm leading-7 text-slate-200"
          initial={{ x: 18, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          {headline}
        </motion.p>
      </div>
    </motion.article>
  );
}
