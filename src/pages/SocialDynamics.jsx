import { motion } from 'framer-motion';
import { ArrowDown, BrainCircuit, Factory, Network, Scale, UsersRound, Zap } from 'lucide-react';

const flow = [
  { title: 'AI Development', icon: BrainCircuit, text: 'AI tạo sinh hoàn thiện và tự động hóa lao động trí óc.' },
  { title: 'Productive Forces', icon: Factory, text: 'Lực lượng sản xuất tăng vọt, chi phí sản xuất gần bằng 0.' },
  { title: 'Private Ownership', icon: Network, text: 'Hạ tầng AI lõi vẫn thuộc sở hữu tập trung của tập đoàn.' },
  { title: 'Wealth Gap', icon: Scale, text: 'Của cải và quyền lực dồn về nhóm chủ sở hữu AI.' },
  { title: 'Alienation', icon: Zap, text: 'Con người bị tách khỏi thành quả lao động và công nghệ do mình tạo ra.' },
  { title: 'Social Consciousness', icon: BrainCircuit, text: 'Xã hội nhận ra bản chất của bất bình đẳng và mâu thuẫn.' },
  { title: 'Mass Movement', icon: UsersRound, text: 'Quần chúng nhân dân tổ chức thành phong trào cải cách hoặc cách mạng.' },
  { title: 'Reform or Revolution', icon: Scale, text: 'Mâu thuẫn được giải quyết bằng cải cách hòa bình hoặc bùng nổ cách mạng.' },
  { title: 'New Social Formation', icon: Factory, text: 'Xã hội mới, tư bản AI cực đoan, hậu khan hiếm hoặc sụp đổ văn minh.' },
];

export default function SocialDynamics() {
  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">Social Dynamics</p>
        <h1 className="mt-2 text-4xl font-black text-white sm:text-5xl">Sơ đồ động lực xã hội trong thời đại AI</h1>
        <p className="mt-3 max-w-4xl text-slate-300">
          Sơ đồ này trực quan hóa cách lực lượng sản xuất AI đi qua quan hệ sở hữu, tha hóa, ý thức xã hội và phong trào
          quần chúng để dẫn tới cải cách, cách mạng hoặc hình thái xã hội mới.
        </p>
      </div>

      <div className="mx-auto max-w-4xl">
        {flow.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.title}>
              <motion.article
                className="rounded-lg border border-cyan-300/20 bg-slate-950/80 p-5 shadow-[0_0_30px_rgba(34,211,238,0.1)]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
                    <Icon />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-white">{node.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{node.text}</p>
                  </div>
                </div>
              </motion.article>
              {index < flow.length - 1 && (
                <div className="grid h-10 place-items-center text-cyan-200">
                  <ArrowDown />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
