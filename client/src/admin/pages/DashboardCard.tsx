import type { LucideIcon } from "lucide-react";

type DashboardCardProps = {
  title: string;
  value: number;
  icon: LucideIcon;
};

const DashboardCard = ({ title, value, icon: Icon }: DashboardCardProps) => {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-5 lg:p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm text-slate-500 sm:text-base">{title}</p>

          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
            {value}
          </h2>
        </div>

        <div className="rounded-xl bg-blue-100 p-3 sm:p-4">
          <Icon className="text-blue-700" size={24} />
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
