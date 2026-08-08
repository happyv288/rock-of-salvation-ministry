import { HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";

const FloatingPrayerButton = () => {
  return (
    <Link
      to="/prayer"
      className="fixed bottom-28 right-8 z-50 flex items-center gap-3 rounded-full bg-blue-700 px-6 py-4 font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-blue-800"
    >
      <HeartHandshake size={20} />
      Prayer
    </Link>
  );
};

export default FloatingPrayerButton;