import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Cpu, Gauge, Megaphone, RotateCcw, ScrollText, Trophy } from 'lucide-react';
import { MAX_TURNS, START_YEAR } from '../utils/gameLogic.js';
import { statMeta } from '../data/policies.js';

const context = [
  'AI tạo sinh đã hoàn thiện: tự lập trình, tự thiết kế tòa nhà, tự chẩn đoán bệnh và tự viết kịch bản phim.',
  'Các tập đoàn AI nắm giữ 90% của cải thế giới, trong khi chi phí sản xuất giảm gần bằng 0.',
  'Hàng tỷ luật sư, kế toán, lập trình viên, nhà văn mất việc và trở thành nhóm người thừa thãi trong trật tự cũ.',
  'Biểu tình bùng nổ đòi Thuế Robot, UBI và quyền kiểm soát xã hội đối với hạ tầng AI lõi.',
];

const steps = [
  {
    title: '1. Bắt đầu một ván mới',
    text: 'Nhấn Bắt đầu chơi ở Trang chủ. Game tạo trạng thái ban đầu và lưu vào localStorage của trình duyệt.',
  },
  {
    title: '2. Đọc Bảng điều khiển',
    text: 'Theo dõi các chỉ số quốc gia, bản tin 20:30 và cảnh báo từ AI Advisor.',
  },
  {
    title: '3. Chọn chính sách mỗi lượt',
    text: 'Mỗi lượt tương ứng một năm từ 2030 đến 2038. Bạn chọn đúng 1 chính sách để định hướng xã hội.',
  },
  {
    title: '4. Xử lý sự kiện xã hội',
    text: 'Sau mỗi 2 lượt, một event xuất hiện. Lựa chọn trong event cũng làm thay đổi chỉ số và phản ánh mâu thuẫn xã hội.',
  },
  {
    title: '5. Hoàn thành 8 lượt',
    text: `Sau ${MAX_TURNS} lượt, game gọi tên ending dựa trên bộ chỉ số và đưa ra kết luận học thuật.`,
  },
];

const endings = [
  'Chủ Nghĩa Xã Hội AI: kiểm soát AI cao, chênh lệch thấp, hạnh phúc cao.',
  'Chủ Nghĩa Tư Bản AI: năng suất cao, chênh lệch giàu nghèo rất cao.',
  'Cách Mạng Xã Hội: nguy cơ cách mạng vượt ngưỡng nguy hiểm.',
  'Sụp Đổ Văn Minh: hạnh phúc thấp, ngân sách thấp, nguy cơ cách mạng cao.',
  'Tương Lai Cân Bằng: cải cách giữ các mâu thuẫn dưới ngưỡng bùng nổ.',
];

export default function Guide() {
  return (
    <section className="space-y-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">Hướng dẫn chi tiết</p>
          <h1 className="mt-2 text-4xl font-black text-white sm:text-5xl">Cách chơi AI Revolution 2030</h1>
          <p className="mt-3 max-w-3xl text-slate-300">
            Bạn là nhà lãnh đạo quốc gia trong thời điểm AI thay thế lao động trí óc. Mục tiêu là điều chỉnh quan hệ
            sở hữu, phân phối và kiểm soát AI để xã hội không rơi vào cách mạng bạo lực hoặc sụp đổ.
          </p>
        </div>
        <Link
          to="/dashboard"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-black transition hover:bg-white"
        >
          Vào game
          <ArrowRight size={18} />
        </Link>
      </div>

      <motion.section
        className="rounded-lg border border-cyan-300/15 bg-slate-950/75 p-5"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-4 flex items-center gap-3">
          <Cpu className="text-cyan-200" />
          <h2 className="text-2xl font-black text-white">Bối cảnh 2030</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {context.map((item) => (
            <p key={item} className="rounded-md border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-300">
              {item}
            </p>
          ))}
        </div>
      </motion.section>

      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          className="rounded-lg border border-cyan-300/15 bg-slate-950/75 p-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-4 flex items-center gap-3">
            <Gauge className="text-cyan-200" />
            <h2 className="text-2xl font-black text-white">Luồng chơi {START_YEAR}-2038</h2>
          </div>
          <div className="space-y-4">
            {steps.map((step) => (
              <div key={step.title} className="rounded-md border border-white/10 bg-white/5 p-4">
                <h3 className="font-bold text-cyan-100">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{step.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="rounded-lg border border-violet-300/15 bg-slate-950/75 p-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
        >
          <div className="mb-4 flex items-center gap-3">
            <BarChart3 className="text-violet-200" />
            <h2 className="text-2xl font-black text-white">Ý nghĩa các chỉ số</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.entries(statMeta).map(([key, meta]) => (
              <div key={key} className="rounded-md border border-white/10 bg-white/5 p-4">
                <h3 className="font-bold text-white">{meta.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{meta.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-lg border border-cyan-300/15 bg-slate-950/75 p-5">
          <div className="mb-4 flex items-center gap-3">
            <ScrollText className="text-cyan-200" />
            <h2 className="text-xl font-black text-white">Đọc chính sách</h2>
          </div>
          <p className="text-sm leading-7 text-slate-300">
            Mỗi thẻ chính sách có phần Tăng, Giảm, Hệ quả và Phân tích lý luận. Hãy chú ý đánh đổi giữa năng suất,
            kiểm soát AI, ngân sách, hạnh phúc và nguy cơ cách mạng.
          </p>
        </div>

        <div className="rounded-lg border border-violet-300/15 bg-slate-950/75 p-5">
          <div className="mb-4 flex items-center gap-3">
            <Trophy className="text-violet-200" />
            <h2 className="text-xl font-black text-white">Các kết thúc</h2>
          </div>
          <div className="space-y-2 text-sm leading-6 text-slate-300">
            {endings.map((ending) => (
              <p key={ending}>- {ending}</p>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-rose-300/15 bg-slate-950/75 p-5">
          <div className="mb-4 flex items-center gap-3">
            <Megaphone className="text-rose-200" />
            <h2 className="text-xl font-black text-white">Bản tin và sự kiện</h2>
          </div>
          <p className="text-sm leading-7 text-slate-300">
            Bản tin 20:30 thay đổi theo chính sách vừa chọn. Event system xuất hiện sau mỗi 2 lượt để mô phỏng khủng
            hoảng xã hội như sa thải hàng loạt, độc quyền AI hoặc phong trào của nhóm người thừa thãi.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-white/10 bg-white/5 p-5">
        <div className="mb-4 flex items-center gap-3">
          <RotateCcw className="text-cyan-200" />
          <h2 className="text-xl font-black text-white">Lưu và chơi lại</h2>
        </div>
        <p className="text-sm leading-7 text-slate-300">
          Game tự lưu tiến trình trên trình duyệt hiện tại. Nút Chơi lại xóa ván cũ, tạo lại điều kiện khởi đầu và đưa
          bạn về Trang chủ.
        </p>
      </div>
    </section>
  );
}
