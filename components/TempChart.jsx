import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

export default function TempChart({ history, feverThreshold }) {
  if (!history || history.length === 0) {
    return <div className="flex h-24 items-center justify-center text-xs text-ink/40">No readings yet</div>;
  }
  return (
    <div className="h-24">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={history} margin={{ top: 6, right: 8, bottom: 0, left: -22 }}>
          <XAxis dataKey="day" tick={{ fontSize: 10 }} tickFormatter={(d) => `D${d}`} />
          <YAxis domain={[96, 104]} tick={{ fontSize: 10 }} width={30} />
          <ReferenceLine y={feverThreshold} stroke="#C4574B" strokeDasharray="3 3" />
          <Tooltip
            formatter={(v) => [`${v}°F`, "Temp"]}
            labelFormatter={(d) => `Day ${d}`}
            contentStyle={{ fontSize: 12, borderRadius: 8 }}
          />
          <Line type="monotone" dataKey="temperature" stroke="#1F7A7D" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
