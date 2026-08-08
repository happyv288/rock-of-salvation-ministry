import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  getNotifications,
  markNotificationRead,
  type Notification,
} from "../../services/notification.service";

type Props = {
  open: boolean;
  onClose: () => void;
  refreshCount: () => void;
};

const NotificationDropdown = ({ open, onClose, refreshCount }: Props) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      loadNotifications();
    }
  }, [open]);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications();

      setNotifications(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleClick = async (notification: Notification) => {
    try {
      await markNotificationRead(notification._id);

      // Remove immediately from UI
      setNotifications((prev) =>
        prev.filter((item) => item._id !== notification._id),
      );

      refreshCount();

      navigate(notification.link);

      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  if (!open) return null;

  return (
    <div className="absolute right-0 top-16 z-50 w-96 rounded-2xl border bg-white shadow-2xl">
      <div className="border-b p-4">
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <Bell size={18} />
          Notifications
        </h3>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <p className="p-6 text-center text-slate-500">
            No new notifications.
          </p>
        ) : (
          notifications.map((item) => (
            <button
              key={item._id}
              onClick={() => handleClick(item)}
              className="w-full border-b p-4 text-left transition hover:bg-slate-50"
            >
              <h4 className="font-semibold">{item.title}</h4>

              <p className="mt-1 text-sm text-slate-600">{item.message}</p>

              <p className="mt-2 text-xs text-slate-400">
                {new Date(item.createdAt).toLocaleString()}
              </p>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;
