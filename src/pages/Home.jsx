import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Banknote, Cpu, Factory, Play, RadioTower, UsersRound } from 'lucide-react';
import { createInitialGameState, saveGame } from '../utils/gameLogic.js';

const contextCards = [
  {
    title: 'AI tạo sinh hoàn thiện',
    icon: Cpu,
    text: 'AI có thể tự lập trình, thiết kế tòa nhà, chẩn đoán bệnh và viết kịch bản phim tốt hơn con người.',
  },
  {
    title: '90% của cải trong tay tập đoàn AI',
    icon: Banknote,
    text: 'Các công ty kiểm soát mô hình lõi và trung tâm dữ liệu nắm phần lớn của cải thế giới.',
  },
  {
    title: 'Chi phí sản xuất gần bằng 0',
    icon: Factory,
    text: 'Sức sản xuất tăng vọt, nhưng quyền truy cập vào AI vẫn bị khóa sau quan hệ sở hữu tư nhân.',
  },
  {
    title: 'Nhóm người thừa thãi',
    icon: UsersRound,
    text: 'Luật sư, kế toán, lập trình viên, nhà văn mất việc và biểu tình đòi Thuế Robot cùng UBI.',
  },
];

export default function Home() {
  const startGame = () => {
    saveGame(createInitialGameState());
  };

  return (
    <section className="space-y-12">
      <div className="grid min-h-[calc(100vh-7rem)] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            <RadioTower size={17} />
            Mô phỏng chiến lược năm 2030
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-tight text-white sm:text-7xl lg:text-8xl">
            AI Revolution 2030
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            AI tổng quát đã thay thế phần lớn lao động trí óc. Bạn lãnh đạo một quốc gia mắc kẹt giữa năng suất bùng
            nổ, sở hữu tư nhân trí tuệ máy, thất nghiệp hàng loạt, tính chính danh công cộng và khả năng xuất hiện một
            trật tự xã hội mới.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/dashboard"
              onClick={startGame}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-300 px-6 py-4 text-sm font-black uppercase tracking-[0.18em] text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.35)] transition hover:bg-white"
            >
              <Play size={18} />
              Bắt đầu chơi
            </Link>
            <Link
              to="/revolution-analysis"
              className="inline-flex items-center justify-center rounded-lg border border-violet-300/35 px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-violet-100 transition hover:bg-violet-300 hover:text-black"
            >
              Phân tích đề bài
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="relative min-h-[420px] overflow-hidden rounded-lg border border-cyan-300/20 bg-slate-950/65 shadow-[0_0_60px_rgba(34,211,238,0.16)]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(34,211,238,0.16),transparent_38%),linear-gradient(315deg,rgba(168,85,247,0.22),transparent_45%)]" />
          <div className="absolute inset-x-0 bottom-0 h-44 city-silhouette" />
          <div className="absolute left-8 top-8 w-64 rounded-lg border border-cyan-300/20 bg-black/50 p-4 backdrop-blur">
            <p className="font-mono text-sm text-cyan-200">MÔ HÌNH: CIVIC-AI-9</p>
            <p className="mt-2 text-3xl font-black text-white">90%</p>
            <p className="text-sm text-slate-400">của cải do tập đoàn AI kiểm soát</p>
          </div>
          <div className="absolute bottom-10 right-7 w-72 rounded-lg border border-violet-300/25 bg-black/55 p-4 backdrop-blur">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet-200">Chỉ số mâu thuẫn</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-violet-300 to-cyan-300"
                initial={{ width: '20%' }}
                animate={{ width: ['20%', '78%', '52%'] }}
                transition={{ duration: 4, repeat: Infinity, repeatType: 'mirror' }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      <section>
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">Bối cảnh 2030</p>
          <h2 className="mt-2 text-3xl font-black text-white">Khi AI giải phóng sức sản xuất nhưng của cải bị khóa lại</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {contextCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                className="rounded-lg border border-cyan-300/15 bg-slate-950/75 p-5"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
                  <Icon size={21} />
                </div>
                <h3 className="text-lg font-bold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{card.text}</p>
              </motion.article>
            );
          })}
        </div>
      </section>
    </section>
  );
}
