import Notification from "../models/Notification";

interface NotificationData {
  title: string;
  message: string;
  type: "Prayer" | "Contact" | "Donation" | "Sermon" | "Event";
  link: string;
}

export const createNotification = async ({
  title,
  message,
  type,
  link,
}: NotificationData) => {
  try {
    await Notification.create({
      title,
      message,
      type,
      link,
      read: false,
    });
  } catch (error) {
    console.error("Notification Error:", error);
  }
};
