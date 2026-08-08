import DashboardHeader from "./DashboardHeader";
import DashboardStats from "../components/DashboardStats";
import QuickActions from "../components/QuickActions";
import UpcomingEvents from "../components/UpcomingEvents";
import RecentPrayerRequests from "../components/RecentPrayerRequests";
import RecentContacts from "../components/RecentContacts";
import RecentSermons from "../components/RecentSermons";
import RecentActivity from "../pages/RecentActivity";
import DashboardAnalytics from "../components/DashboardAnalytics";
import DashboardCharts from "../components/DashboardCharts";


const Dashboard = () => {
  return (
    <div className="space-y-8">
      <DashboardHeader />
      <DashboardStats />
      <QuickActions />
      <DashboardCharts />
      <UpcomingEvents />
      <RecentContacts />
      <RecentPrayerRequests />
      <RecentSermons />
      <RecentActivity />
      <DashboardAnalytics />
    </div>
  );
};

export default Dashboard;
