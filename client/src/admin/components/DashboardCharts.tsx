import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  BarChart,
  AreaChart,
  PieChart,
  Pie,
  Cell,
  Area,
  Bar,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import {
  getDashboardAnalytics,
  type DashboardAnalytics,
} from "../../services/dashboard.service";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#9333ea",
];

const Card = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-3xl bg-white p-6 shadow-sm">
    <h3 className="mb-6 text-xl font-bold text-slate-900">
      {title}
    </h3>

    <div className="h-72">
      {children}
    </div>
  </div>
);

const DashboardCharts = () => {
  const [analytics, setAnalytics] =
    useState<DashboardAnalytics | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const data = await getDashboardAnalytics();
        setAnalytics(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center">
        Loading dashboard...
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center">
        Unable to load dashboard.
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid gap-6 xl:grid-cols-2"
    >
      <Card title="Website Visitors">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={analytics.visitors}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#2563eb"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Prayer Requests">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={analytics.prayers}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="value"
              fill="#16a34a"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Sermon Views">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={analytics.sermons}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#2563eb"
              fill="#2563eb"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Attendance Distribution">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={analytics.attendance}
              dataKey="value"
              outerRadius={90}
              label
            >
              {analytics.attendance.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </motion.div>
  );
};

export default DashboardCharts;