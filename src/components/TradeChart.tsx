"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { tradeData } from "@/lib/tradeData";

const TradeChart = () => (
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={tradeData}>
      <XAxis dataKey="year" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="export" stroke="#2563eb" />
      <Line type="monotone" dataKey="import" stroke="#16a34a" />
    </LineChart>
  </ResponsiveContainer>
);

export default TradeChart;
