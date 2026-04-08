"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Point = { label: string; value: number };

type SalesChartProps = {
  data: Point[];
};

export function SalesChart({ data }: SalesChartProps) {
  return (
    <div className="h-[300px] w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="#223247" strokeDasharray="2 2" />
          <XAxis dataKey="label" stroke="#8893A1" />
          <YAxis stroke="#8893A1" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#F26A21" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
