"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

type InventorySlice = {
  name: string;
  value: number;
};

const colors = ["#4F7A57", "#B67A2D", "#A1463D", "#223247"];

type InventoryChartProps = {
  data: InventorySlice[];
};

export function InventoryChart({ data }: InventoryChartProps) {
  return (
    <div className="h-[300px] w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={95}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
