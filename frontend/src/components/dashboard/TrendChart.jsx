import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

export default function TrendChart({ data }) {
    return (
    <div className="card card-pad">
      <div className="mt-2 h-64 w-full">
        
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="session" tick={{ fontSize: 11, fill: '#64748b' }} />
            <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: '#64748b' }} />
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                borderColor: '#cbd5e1',
                fontSize: '12px'
              }}
            />
            <Line
              type="monotone"
              dataKey="interviewScore"
              name="Rubric Score (/10)"
              stroke="#0f766e"
              strokeWidth={2.5}
              dot={{ r: 4, fill: '#0f766e' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
