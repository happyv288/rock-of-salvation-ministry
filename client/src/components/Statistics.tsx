import { useSettings } from "../context/SettingsContext";

const Statistics = () => {
  const { settings } = useSettings();

  const statistics = [
    {
      label: "Years of Ministry",
      value: settings?.yearsOfMinistry ?? 0,
      suffix: "+",
    },
    {
      label: "Weekly Services",
      value: settings?.weeklyServices ?? 0,
      suffix: "",
    },
    {
      label: "Ministries",
      value: settings?.totalMinistries ?? 0,
      suffix: "+",
    },
    {
      label: "Lives Impacted",
      value: settings?.livesImpacted ?? 0,
      suffix: "+",
    },
  ];

  return (
    <section className="overflow-hidden bg-blue-700 py-12 text-white sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-white/10 p-5 text-center"
            >
              <h2 className="break-words text-2xl font-bold sm:text-4xl lg:text-5xl">
                {item.value}
                {item.suffix}
              </h2>

              <p className="mt-2 text-xs text-blue-100 sm:text-sm lg:text-base">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
