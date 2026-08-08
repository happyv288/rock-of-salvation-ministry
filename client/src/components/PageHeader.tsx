import { motion } from "framer-motion";

type PageHeaderProps = {
  title: string;
  subtitle: string;
};

const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-700 to-blue-600 py-28 text-white">
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold md:text-6xl"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 max-w-3xl text-lg text-blue-100"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
};

export default PageHeader;
