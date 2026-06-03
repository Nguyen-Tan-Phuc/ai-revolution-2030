import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import HistoricalTimeline from '../components/HistoricalTimeline.jsx';
import { chartDataFromHistory, getSavedGame } from '../utils/gameLogic.js';
import { statMeta } from '../data/policies.js';

const chartColors = {
  productivity: '#22d3ee',
  wealthGap: '#a78bfa',
  happiness: '#34d399',
  budget: '#fbbf24',
  revolutionRisk: '#fb7185',
  aiControl: '#60a5fa',
  surplusPeople: '#f472b6',
  alienation: '#818cf8',
  socialConsciousness: '#a3e635',
};

export default function Statistics() {
  const game = getSavedGame();
  const chartData = chartDataFromHistory(game.history);

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">Thống kê lịch sử</p>
        <h1 className="mt-2 text-4xl font-black text-white sm:text-5xl">Quỹ đạo của nền cộng hòa</h1>
        <p className="mt-3 max-w-3xl text-slate-300">
          Mỗi chính sách viết thêm một dòng vào lịch sử vật chất của AI, sở hữu, phúc lợi và nổi dậy.
        </p>
      </div>

      <HistoricalTimeline history={game.history} />

      <div className="h-[380px] rounded-lg border border-cyan-300/15 bg-slate-950/75 p-4 shadow-[0_0_32px_rgba(34,211,238,0.1)]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 12, right: 22, left: -12, bottom: 8 }}>
            <CartesianGrid stroke="rgba(148,163,184,0.16)" />
            <XAxis dataKey="turn" stroke="#94a3b8" />
            <YAxis domain={[0, 100]} stroke="#94a3b8" />
            <Tooltip
              labelFormatter={(label) => `Lượt ${label}`}
              contentStyle={{
                background: '#020617',
                border: '1px solid rgba(34,211,238,0.25)',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Legend />
            {Object.keys(statMeta).map((key) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={statMeta[key].label}
                stroke={chartColors[key]}
                strokeWidth={2.5}
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="overflow-hidden rounded-lg border border-white/10 bg-slate-950/75">
        <div className="grid grid-cols-[80px_1fr] border-b border-white/10 bg-white/5 px-4 py-3 text-sm font-bold uppercase tracking-[0.14em] text-slate-300 sm:grid-cols-[90px_220px_1fr]">
          <span>Lượt</span>
          <span className="hidden sm:block">Chính sách</span>
          <span>Năm / Hệ quả</span>
        </div>
        {game.history.map((entry, index) => (
          <div
            key={`${entry.turn}-${entry.policy}-${index}`}
            className="grid grid-cols-[80px_1fr] gap-2 border-b border-white/5 px-4 py-4 text-sm text-slate-300 last:border-b-0 sm:grid-cols-[90px_220px_1fr]"
          >
            <span className="font-mono text-cyan-200">{entry.turn}</span>
            <span className="hidden font-semibold text-white sm:block">{entry.policy}</span>
            <span>
              <span className="mb-1 block font-semibold text-white sm:hidden">{entry.policy}</span>
              <span className="font-mono text-cyan-200">{entry.year}</span>
              <span className="mx-2 text-slate-500">·</span>
              {entry.consequence}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
