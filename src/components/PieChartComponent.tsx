import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { formatTime } from "../utils/utils";

interface PieChartComponentProps {
  data: { name: string; value: number }[];
}

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f7f", "#7fbfff"];

export default function PieChartComponent ({ data }: PieChartComponentProps) {
  if (!data.length) return <p className="text-center text-gray-500 mt-4">Nenhuma atividade.</p>;

  return (
    <PieChart width={400} height={300}>
      <Pie data={data} cx={200} cy={150} outerRadius={110} dataKey="value" nameKey="name" label>
        {data.map((_, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip formatter={(value: number) => formatTime(value)} />
      <Legend />
    </PieChart>
  );
};
