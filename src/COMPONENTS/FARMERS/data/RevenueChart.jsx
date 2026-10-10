import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { api } from "../../../services/dataService";

const RevenueChart = ({ farmerId }) => {
  const [chartData, setChartData] = useState([]);
  const [months, setMonths] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("All Months");
  const [showDropdown, setShowDropdown] = useState(false);
  const [error, setError] = useState(null);

  const monthOrder = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];

  useEffect(() => {
    if (!farmerId) return;

    let cancelled = false;
    api.revenue.summary(new Date().getFullYear()).then((summary) => {
      if (cancelled) return;
      const sortedData = (summary.months || [])
        .map((item) => ({ month: String(item.month).slice(0, 3).toUpperCase(), amount: Number(item.total) || 0 }))
        .filter((item) => monthOrder.includes(item.month) && item.amount > 0)
        .sort((left, right) => monthOrder.indexOf(left.month) - monthOrder.indexOf(right.month));
      setChartData(sortedData);
      setMonths(sortedData.map((item) => item.month));
      setError(null);
    }).catch((requestError) => {
      if (!cancelled) setError(requestError.message);
    });
    return () => { cancelled = true; };
  }, [farmerId]);

  const handleMonthSelect = (month) => {
    setSelectedMonth(month);
    setShowDropdown(false);
  };

  const filteredData =
    selectedMonth === "All Months"
      ? chartData
      : chartData.filter((item) => item.month === selectedMonth);

  return (
    <div className='bg-gray-200 rounded-xl p-[20px] w-full relative'>
      <div className='flex justify-end mb-2 relative'>
        <button
          className='bg-white px-4 py-1 rounded-md shadow border text-sm'
          onClick={() => setShowDropdown((prev) => !prev)}
        >
          {selectedMonth} ▾
        </button>

        {showDropdown && (
          <ul className='absolute right-0 top-10 z-10 bg-white shadow rounded border w-40'>
            <li
              onClick={() => handleMonthSelect("All Months")}
              className='px-4 py-2 hover:bg-gray-100 cursor-pointer'
            >
              All Months
            </li>
            {months.map((month) => (
              <li
                key={month}
                onClick={() => handleMonthSelect(month)}
                className='px-4 py-2 hover:bg-gray-100 cursor-pointer'
              >
                {month}
              </li>
            ))}
          </ul>
        )}
      </div>

      {error && <p role="alert" className="mb-2 text-sm text-red-700">{error}</p>}

      <ResponsiveContainer
        width='100%'
        height={300}
        className='p-[10px] text-[12px] lg:text-md'
      >
        <BarChart data={filteredData}>
          <CartesianGrid strokeDasharray='3 3' />
          <XAxis dataKey='month' stroke='#cb3f27' />
          <YAxis tickFormatter={(value) => `₦${value.toLocaleString()}`} />
          <Tooltip
            formatter={(value) => [`₦${value.toLocaleString()}`, "Revenue"]}
          />
          <Legend />
          <Bar
            dataKey='amount'
            fill='green'
            radius={[8, 8, 0, 0]}
            name='Revenue'
            barSize={30}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;
