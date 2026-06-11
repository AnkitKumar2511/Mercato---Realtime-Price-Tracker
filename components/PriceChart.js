"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { getPriceHistory } from "@/app/actions";
import { Loader2, TrendingDown } from "lucide-react";

export default function PriceChart({ productId }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const history = await getPriceHistory(productId);

      const chartData = history.map((item) => {
        // Formats the date cleanly as "MMM DD" (e.g. "Jun 11")
        const dateObj = new Date(item.checked_at);
        return {
          date: dateObj.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          }),
          price: parseFloat(item.price),
        };
      });

      setData(chartData);
      setLoading(false);
    }

    loadData();
  }, [productId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10 text-slate-400 w-full font-sans text-xs">
        <Loader2 className="w-4 h-4 animate-spin mr-2 text-teal-400" />
        Analyzing database logs...
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-10 text-slate-500 w-full font-sans text-xs flex flex-col items-center gap-2">
        <TrendingDown className="w-5 h-5 text-slate-600" />
        <span>No price telemetry recorded. Waiting for the next automated sweep.</span>
      </div>
    );
  }

  return (
    <div className="w-full font-sans">
      <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-slate-400 flex items-center gap-1.5 font-sans">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
        Price Trend Telemetry
      </h4>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 10, fill: "#64748b" }} 
            stroke="#1e293b" 
            tickLine={false}
          />
          <YAxis 
            tick={{ fontSize: 10, fill: "#64748b" }} 
            stroke="#1e293b" 
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              borderRadius: "10px",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)",
            }}
            labelStyle={{ color: "#94a3b8", fontSize: "11px", fontWeight: "bold" }}
            itemStyle={{ color: "#2dd4bf", fontSize: "12px", fontWeight: "bold", padding: 0 }}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#2dd4bf"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorPrice)"
            dot={{ fill: "#0f172a", stroke: "#2dd4bf", strokeWidth: 1.5, r: 3 }}
            activeDot={{ r: 5, strokeWidth: 0, fill: "#2dd4bf" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
