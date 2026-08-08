import {
  HandCoins,
  Gift,
  Building2,
  Globe,
  Heart,
  Sprout,
  Church,
} from "lucide-react";

export const givingCategories = [
  {
    slug: "tithes",
    title: "Tithes",
    description:
      "Faithfully honor God by returning your tithe as an act of worship and obedience.",
    scripture: "Malachi 3:10",
    verse: "Bring the whole tithe into the storehouse...",
    icon: HandCoins,
    color: "from-blue-600 to-indigo-700",
  },
  {
    slug: "offerings",
    title: "Offerings",
    description:
      "Support the daily work of the ministry through your freewill offerings.",
    scripture: "2 Corinthians 9:7",
    verse:
      "Each of you should give what you have decided in your heart to give.",
    icon: Gift,
    color: "from-emerald-500 to-green-600",
  },
  {
    slug: "building-project",
    title: "Building Project",
    description:
      "Help us build and maintain facilities where lives are transformed through Christ.",
    scripture: "Exodus 25:2",
    verse:
      "Receive an offering from everyone whose heart prompts them to give.",
    icon: Building2,
    color: "from-orange-500 to-amber-600",
  },
  {
    slug: "missions",
    title: "Missions",
    description:
      "Partner with us in spreading the Gospel locally and across the nations.",
    scripture: "Matthew 28:19",
    verse: "Go and make disciples of all nations.",
    icon: Globe,
    color: "from-purple-600 to-pink-600",
  },
  {
    slug: "thanksgiving",
    title: "Thanksgiving",
    description:
      "Express your gratitude to God by giving a special thanksgiving offering.",
    scripture: "Psalm 100:4",
    verse: "Enter His gates with thanksgiving and His courts with praise.",
    icon: Heart,
    color: "from-red-500 to-rose-600",
  },
  {
    slug: "first-fruits",
    title: "First Fruits",
    description:
      "Dedicate the first and best of your increase to the Lord in faith.",
    scripture: "Proverbs 3:9",
    verse:
      "Honor the Lord with your wealth, with the firstfruits of all your crops.",
    icon: Sprout,
    color: "from-lime-500 to-green-600",
  },
  {
    slug: "kingdom-partnership",
    title: "Kingdom Partnership",
    description:
      "Become a ministry partner supporting outreach, discipleship and community impact.",
    scripture: "Philippians 4:15",
    verse:
      "No church entered into partnership with me except you only.",
    icon: Church,
    color: "from-cyan-500 to-sky-600",
  },
];
