import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Icon } from "@iconify/react";
import { api } from "../../../services/dataService";

const monthOrder = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const shortMonth = (month) => month[0] + month.slice(1).toLowerCase();
const naira = (value) => `₦${Number(value).toLocaleString("en-NG")}`;
const compactNaira = (value) =>
  `₦${Number(value).toLocaleString("en-NG", { notation: "compact", maximumFractionDigits: 1 })}`;

const RevenueChart = ({ farmerId }) => {
  const [totals, setTotals] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!farmerId) return undefined;
    let cancelled = false;
    api.revenue
      .summary(new Date().getFullYear())
      .then((summary) => {
        if (cancelled) return;
        setTotals(Object.fromEntries(
          (summary.months || []).map((item) => [String(item.month).slice(0, 3).toUpperCase(), Number(item.total) || 0]),
        ));
        setError(null);
        setLoaded(true);
      })
      .catch((requestError) => {
        if (!cancelled) setError(requestError.message);
      });
    return () => {
      cancelled = true;
    };
  }, [farmerId]);

  if (error) return <p role='alert' className='mt-4 text-red-700'>{error}</p>;

  const data = monthOrder.map((month) => ({ month: shortMonth(month), amount: totals[month] || 0 }));
  const best = Math.max(...data.map((item) => item.amount));
  if (!data.some((item) => item.amount > 0)) {
    return (
      <div className='flex min-h-64 flex-col items-center justify-center text-center'>
        <Icon icon='lucide:chart-no-axes-combined' width={44} height={44} className='text-brand' />
        <p className='mt-4 max-w-[36ch] text-gray-600'>
          {loaded ? "Your earnings will show here once a buyer pays for an order." : "Loading your earnings…"}
        </p>
      </div>
    );
  }

  return (
    <div className='mt-6 h-72'>
      <ResponsiveContainer width='100%' height='100%'>
        <BarChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke='#efe9f1' />
          <XAxis dataKey='month' tickLine={false} axisLine={false} tick={{ fill: "#57475d", fontSize: 13 }} />
          <YAxis tickFormatter={compactNaira} tickLine={false} axisLine={false} width={56} tick={{ fill: "#57475d", fontSize: 13 }} />
          <Tooltip cursor={{ fill: "#f1e8f4" }} formatter={(value) => [naira(value), "Earned"]} />
          <Bar dataKey='amount' radius={[12, 12, 4, 4]} maxBarSize={44} animationDuration={1100}>
            {data.map((item) => <Cell key={item.month} fill={item.amount === best ? "#ff5a36" : "#5b1f6d"} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;
