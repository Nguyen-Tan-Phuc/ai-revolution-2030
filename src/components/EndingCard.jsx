import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { resetGame } from '../utils/gameLogic.js';

const lessonSummary = [
  'AI trong bối cảnh 2030 là lực lượng sản xuất mới, có khả năng tạo ra của cải với chi phí rất thấp.',
  'Mâu thuẫn xã hội xuất hiện khi lực lượng sản xuất đã xã hội hóa cao nhưng quyền sở hữu AI vẫn tập trung vào số ít.',
  'Tha hóa tăng khi con người bị tách khỏi quyền kiểm soát AI do chính lao động xã hội tạo ra.',
  'Ý thức xã hội và quần chúng nhân dân quyết định mâu thuẫn đi theo cải cách hòa bình hay cách mạng bùng nổ.',
  'Nhóm lao động trí óc mất việc trở thành lực lượng xã hội mới, tạo áp lực đòi phân phối lại thặng dư AI.',
  'Tương lai không tất yếu một chiều: xã hội có thể tiến tới hậu khan hiếm, chia sẻ lợi ích AI, tư bản AI cực đoan hoặc sụp đổ.',
];

export default function EndingCard({ ending, onReset }) {
  const handleReset = () => {
    resetGame();
    onReset?.();
  };

  return (
    <motion.section
      className="mx-auto max-w-4xl rounded-lg border border-cyan-300/25 bg-slate-950/80 p-7 text-center shadow-[0_0_48px_rgba(34,211,238,0.16)] backdrop-blur"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full border border-violet-300/30 bg-violet-300/10 text-violet-200">
        <Sparkles />
      </div>
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">Hình thái lịch sử cuối cùng</p>
      <h1 className="mt-3 text-4xl font-black text-white sm:text-6xl">{ending.title}</h1>
      <p className="mt-3 font-mono text-sm uppercase tracking-[0.18em] text-violet-200">{ending.classification}</p>
      <p className="mx-auto mt-3 max-w-2xl rounded-md border border-violet-300/15 bg-violet-300/5 p-3 text-sm leading-6 text-violet-50">
        {ending.pathway.description}
      </p>
      <p className="mt-4 text-xl text-violet-100">{ending.tone}</p>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">{ending.description}</p>

      <div className="mt-7 grid gap-4 text-left md:grid-cols-2">
        <div className="rounded-md border border-amber-300/15 bg-amber-300/5 p-4">
          <h2 className="font-bold text-amber-100">Nguyên nhân dẫn đến ending</h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">{ending.cause}</p>
        </div>
        <div className="rounded-md border border-cyan-300/15 bg-cyan-300/5 p-4">
          <h2 className="font-bold text-cyan-100">Kết luận học thuật</h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">{ending.academicConclusion}</p>
        </div>
      </div>

      <div className="mt-5 rounded-md border border-violet-300/15 bg-violet-300/5 p-5 text-left">
        <h2 className="text-lg font-bold text-violet-100">Tóm tắt bài học sau game</h2>
        <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
          {lessonSummary.map((lesson) => (
            <p key={lesson}>- {lesson}</p>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to="/statistics"
          className="rounded-lg border border-cyan-300/40 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-cyan-100 transition hover:bg-cyan-300 hover:text-black"
        >
          Xem thống kê
        </Link>
        <Link
          to="/revolution-analysis"
          className="rounded-lg border border-violet-300/40 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-violet-100 transition hover:bg-violet-300 hover:text-black"
        >
          Xem phân tích
        </Link>
        <Link
          to="/"
          onClick={handleReset}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-black transition hover:bg-cyan-200"
        >
          <RotateCcw size={17} />
          Chơi lại
        </Link>
      </div>
    </motion.section>
  );
}
