import { motion } from 'framer-motion';
import { ArrowRight, Brain, Factory, Flame, GitBranch, Landmark, Scale, ShieldX } from 'lucide-react';

const analysisCards = [
  {
    title: 'Lực lượng sản xuất mới',
    icon: Factory,
    text: 'AI có thể tự lập trình, thiết kế tòa nhà, chẩn đoán bệnh và viết kịch bản phim tốt hơn con người. Nó tạo ra của cải với chi phí gần bằng 0, nên sức sản xuất đã vượt xa mô hình lao động trí óc cũ.',
  },
  {
    title: 'Quan hệ sản xuất cũ',
    icon: Landmark,
    text: 'Quyền sở hữu AI vẫn tập trung trong tay các tập đoàn nắm 90% của cải thế giới. Lợi ích từ sản xuất xã hội hóa cao lại bị chiếm hữu bởi số ít.',
  },
  {
    title: 'Mâu thuẫn xã hội',
    icon: Scale,
    text: 'Luật sư, kế toán, lập trình viên, nhà văn và nhiều nghề trí óc mất vị trí trong sản xuất. Họ trở thành nhóm người thừa thãi trong trật tự cũ.',
  },
  {
    title: 'Nhu cầu cách mạng',
    icon: Flame,
    text: 'Khi quan hệ sở hữu cũ kìm hãm khả năng giải phóng sức sản xuất của AI, xã hội buộc phải cải cách hoặc cách mạng để thay đổi quyền sở hữu, phân phối và kiểm soát AI.',
  },
  {
    title: 'Hình thái xã hội mới',
    icon: Brain,
    text: 'Nếu AI được xã hội hóa và phục vụ phúc lợi chung, xã hội có thể chuyển sang hình thái hậu khan hiếm hoặc Chủ nghĩa xã hội AI, nơi thặng dư máy móc được chia sẻ rộng rãi.',
  },
  {
    title: 'Nguy cơ sụp đổ',
    icon: ShieldX,
    text: 'Nếu độc quyền AI tiếp tục và mâu thuẫn không được giải quyết, xã hội có thể rơi vào tư bản AI cực đoan, bạo lực chính trị, nội chiến hoặc sụp đổ văn minh.',
  },
];

const flow = ['AI phát triển', 'Sở hữu cũ', 'Mâu thuẫn xã hội', 'Cách mạng/cải cách', 'Hình thái mới hoặc sụp đổ'];

export default function RevolutionAnalysis() {
  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">Phân tích cách mạng xã hội</p>
        <h1 className="mt-2 text-4xl font-black text-white sm:text-5xl">AI, sở hữu và hình thái xã hội mới</h1>
        <p className="mt-3 max-w-4xl text-slate-300">
          Trang này trả lời trực tiếp hai câu hỏi của đề: vì sao xuất hiện yêu cầu cách mạng để giải phóng sức sản xuất,
          và cuộc cách mạng đó có thể mở ra hình thái xã hội mới hay dẫn tới sụp đổ văn minh.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {analysisCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.article
              key={card.title}
              className="rounded-lg border border-cyan-300/15 bg-slate-950/75 p-5 shadow-[0_0_30px_rgba(34,211,238,0.1)]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
                <Icon size={22} />
              </div>
              <h2 className="text-xl font-black text-white">{card.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">{card.text}</p>
            </motion.article>
          );
        })}
      </div>

      <div className="rounded-lg border border-violet-300/20 bg-slate-950/75 p-5">
        <div className="mb-5 flex items-center gap-3">
          <GitBranch className="text-violet-200" />
          <h2 className="text-2xl font-black text-white">Sơ đồ logic lịch sử</h2>
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {flow.map((item, index) => (
            <div key={item} className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-bold text-slate-100">
                {item}
              </div>
              {index < flow.length - 1 && <ArrowRight className="hidden text-cyan-200 lg:block" />}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <article className="rounded-lg border border-cyan-300/15 bg-slate-950/75 p-5">
          <h2 className="text-2xl font-black text-white">Vì sao cần cách mạng để giải phóng sức sản xuất?</h2>
          <p className="mt-4 leading-8 text-slate-300">
            AI là lực lượng sản xuất mới có khả năng tạo ra của cải với chi phí gần bằng 0. Nhưng quan hệ sản xuất vẫn
            dựa trên sở hữu tư nhân tập trung của các tập đoàn AI. Khi sản xuất đã mang tính xã hội hóa cao mà lợi ích
            bị chiếm hữu bởi số ít, mâu thuẫn giữa chủ sở hữu AI và người bị loại khỏi sản xuất tăng lên. Quan hệ sản
            xuất cũ không còn phù hợp, nên xuất hiện yêu cầu cải cách hoặc cách mạng để thay đổi quyền sở hữu, phân
            phối và kiểm soát AI.
          </p>
        </article>

        <article className="rounded-lg border border-rose-300/15 bg-slate-950/75 p-5">
          <h2 className="text-2xl font-black text-white">Hình thái mới hay sụp đổ văn minh?</h2>
          <p className="mt-4 leading-8 text-slate-300">
            Kết quả không tất yếu một chiều. Nếu AI được xã hội hóa, chia sẻ lợi ích và phục vụ phúc lợi chung, xã hội
            có thể chuyển sang hình thái hậu khan hiếm hoặc Chủ nghĩa xã hội AI. Nếu AI tiếp tục bị độc quyền bởi số ít,
            xã hội có thể biến thành tư bản AI cực đoan. Nếu mâu thuẫn không được giải quyết, nguy cơ cách mạng bạo lực,
            nội chiến hoặc sụp đổ văn minh có thể xảy ra.
          </p>
        </article>
      </div>
    </section>
  );
}
