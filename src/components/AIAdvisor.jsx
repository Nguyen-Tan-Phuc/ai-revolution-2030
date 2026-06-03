import { motion } from 'framer-motion';
import { Bot, TriangleAlert } from 'lucide-react';

export const getAdvisorMessages = (stats) => {
  const messages = [];

  if (stats.wealthGap > 70) {
    messages.push(
      'Thưa lãnh đạo, bất bình đẳng đang vượt ngưỡng nguy hiểm. Quan hệ sở hữu AI tập trung đang làm mâu thuẫn xã hội gay gắt.'
    );
  }
  if (stats.budget < 25) {
    messages.push(
      'Thưa lãnh đạo, ngân sách đang suy yếu. Chính phủ khó duy trì UBI và các chính sách điều tiết nếu không tìm nguồn thặng dư AI mới.'
    );
  }
  if (stats.revolutionRisk > 70) {
    messages.push(
      'Thưa lãnh đạo, nguy cơ cách mạng xã hội đang ở mức báo động. Nếu tiếp tục trì hoãn cải cách sở hữu AI, khủng hoảng có thể bùng phát.'
    );
  }
  if (stats.aiControl < 30) {
    messages.push(
      'Thưa lãnh đạo, nhà nước gần như mất quyền kiểm soát hạ tầng AI chiến lược. Các tập đoàn AI đang nắm quyền định đoạt tương lai.'
    );
  }
  if (stats.happiness < 30) {
    messages.push(
      'Thưa lãnh đạo, đời sống xã hội suy giảm nghiêm trọng. Tính chính danh của chính phủ đang bị đe dọa.'
    );
  }
  if (stats.surplusPeople > 70) {
    messages.push(
      'Thưa lãnh đạo, nhóm người thừa thãi đang mở rộng. Người bị AI loại khỏi sản xuất có thể trở thành lực lượng chính trị mới.'
    );
  }
  if (stats.alienation > 80) {
    messages.push(
      'Thưa lãnh đạo, người lao động đang mất quyền kiểm soát đối với thành quả lao động của mình. Hiện tượng tha hóa đạt mức nguy hiểm.'
    );
  }
  if (stats.socialConsciousness > 75 && stats.wealthGap > 65) {
    messages.push(
      'Thưa lãnh đạo, ý thức xã hội đang tăng cùng bất bình đẳng. Nếu không mở đường cải cách, quần chúng có thể chuyển sang hành động cách mạng.'
    );
  }

  return messages.length
    ? messages
    : [
        'Thưa lãnh đạo, các chỉ số chưa vượt ngưỡng khủng hoảng. Khuyến nghị tiếp tục cân bằng năng suất AI với phân phối lợi ích xã hội.',
      ];
};

export default function AIAdvisor({ stats, year }) {
  const messages = getAdvisorMessages(stats);

  return (
    <motion.section
      className="rounded-lg border border-violet-300/20 bg-slate-950/75 p-5 shadow-[0_0_32px_rgba(168,85,247,0.12)]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg border border-violet-300/30 bg-violet-300/10 text-violet-200">
          <Bot size={21} />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-violet-200">AI Advisor</p>
          <h2 className="text-xl font-black text-white">Cố vấn chiến lược năm {year}</h2>
        </div>
      </div>
      <div className="space-y-3">
        {messages.map((message) => (
          <div key={message} className="flex gap-3 rounded-md border border-white/10 bg-white/5 p-3">
            <TriangleAlert size={18} className="mt-0.5 shrink-0 text-amber-200" />
            <p className="text-sm leading-6 text-slate-300">{message}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
