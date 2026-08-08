import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";

const data = [
  { month: "Jan", visitors: 120 },
  { month: "Feb", visitors: 210 },
  { month: "Mar", visitors: 340 },
  { month: "Apr", visitors: 290 },
  { month: "May", visitors: 470 },
  { month: "Jun", visitors: 610 },
  { month: "Jul", visitors: 720 },
];

const DashboardAnalytics = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl bg-white p-6 shadow-sm"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Website Visitors
        </h2>

        <p className="text-slate-500">
          Monthly visitor statistics
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="visitors"
              stroke="#2563eb"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default DashboardAnalytics;