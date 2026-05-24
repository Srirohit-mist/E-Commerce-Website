import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { Sparkles } from "lucide-react";

export default function PriceTrackerChart({ data, currentPrice }) {
  // Custom styled Tooltip representing sci-fi dashboard readout
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-cyber-dark/95 border border-neon-blue/30 rounded-xl text-xs font-mono text-slate-100 shadow-xl backdrop-blur-md">
          <p className="text-neon-blue font-bold tracking-widest uppercase mb-1.5">
            {label} Grid Node
          </p>
          {payload.map((pld, index) => (
            <div
              key={index}
              className="flex items-center gap-2 justify-between mb-0.5"
            >
              <span style={{ color: pld.color }}>● {pld.name}:</span>
              <span className="font-bold">
                ₹{pld.value.toLocaleString("en-IN")}
              </span>
            </div>
          ))}
          <p className="border-t border-white/5 pt-1.5 mt-1.5 text-[8px] text-slate-400">
            DECISION: GRID COMPLIANT
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      className="p-5 bg-cyber-dark/80 rounded-2xl border border-white/5 relative overflow-hidden"
      id="nexus-price-analyser-chart"
    >
      {/* Dynamic scan grid context */}
      <div className="absolute inset-0 bg-radial from-neon-blue/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-neon-blue animate-pulse" />
          <h4 className="font-display font-medium text-xs text-slate-200 uppercase tracking-widest">
            NEXUS Price Chronology & Forecast
          </h4>
        </div>
        <div className="text-[10px] font-mono text-neon-green bg-neon-green/5 border border-neon-green/30 px-2 py-0.5 rounded-md">
          CONFIDENCE COEFFICIENT: 96.4%
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="2 6"
              stroke="rgba(255, 255, 255, 0.05)"
            />
            <XAxis
              dataKey="date"
              stroke="rgba(255, 255, 255, 0.4)"
              fontSize={10}
              tickLine={false}
              fontFamily="var(--font-mono)"
            />

            <YAxis
              stroke="rgba(255, 255, 255, 0.4)"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              domain={["auto", "auto"]}
              fontFamily="var(--font-mono)"
            />

            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              wrapperStyle={{
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                color: "#94a3b8",
              }}
            />

            <Line
              name="Nexus Value Credits"
              type="monotone"
              dataKey="price"
              stroke="#00f0ff"
              strokeWidth={3}
              dot={{ r: 4, strokeWidth: 1, fill: "#0a0b10" }}
              activeDot={{ r: 6 }}
            />

            <Line
              name="MarketCompetitor Pricing"
              type="monotone"
              dataKey="competitorPrice"
              stroke="#bd00ff"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={{ r: 3, strokeWidth: 1, fill: "#0a0b10" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/5 font-mono text-[9px] text-slate-400">
        <div>
          <span className="text-slate-500">Historical lowest index point:</span>
          <span className="font-bold text-neon-green ml-1">
            ₹{Math.round(currentPrice * 0.72).toLocaleString("en-IN")}
          </span>
        </div>
        <div className="text-right">
          <span className="text-slate-500">Predicted Future Target (60d):</span>
          <span className="font-bold text-neon-blue ml-1">
            ₹{Math.round(currentPrice * 0.92).toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </div>
  );
}
