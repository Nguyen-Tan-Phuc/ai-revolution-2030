import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

export default function AcademicConclusion({ ending, stats, factions }) {
  const items = [
    {
      title: 'Nguyên nhân dẫn tới kết quả',
      text: ending.cause,
    },
    {
      title: 'Quan hệ giữa LLSX và QHSX',
      text:
        'AI là lực lượng sản xuất mới, nhưng quan hệ sản xuất xoay quanh sở hữu, phân phối và kiểm soát AI quyết định nó giải phóng con người hay làm sâu sắc thêm bất bình đẳng.',
    },
    {
      title: 'Vai trò của quần chúng nhân dân',
      text: `Public Movement đạt ${factions.publicMovement}%. Khi quần chúng tổ chức đủ mạnh, họ có thể trở thành chủ thể thúc đẩy cải cách hoặc cách mạng xã hội.`,
    },
    {
      title: 'Vai trò của ý thức xã hội',
      text: `Ý thức xã hội đạt ${stats.socialConsciousness}%. Chỉ số này cho thấy mức xã hội nhận ra bất bình đẳng, tha hóa và mâu thuẫn sở hữu AI.`,
    },
    {
      title: 'Phân loại học thuật',
      text: `${ending.classification}. ${ending.pathway.description}`,
    },
  ];

  return (
    <motion.section
      className="rounded-lg border border-violet-300/20 bg-slate-950/80 p-5 shadow-[0_0_42px_rgba(168,85,247,0.14)]"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-lg border border-violet-300/30 bg-violet-300/10 text-violet-200">
          <GraduationCap />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-violet-200">Academic Conclusion</p>
          <h2 className="text-3xl font-black text-white">Kết luận học thuật sau mô phỏng</h2>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="rounded-md border border-white/10 bg-white/5 p-4">
            <h3 className="font-bold text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-300">{item.text}</p>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
