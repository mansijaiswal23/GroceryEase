import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SectionHeader = ({ title, subtitle, link }: { title: string; subtitle?: string; link?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="flex items-end justify-between mb-4"
  >
    <div>
      <h2 className="font-display text-xl md:text-2xl font-bold">{title}</h2>
      {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
    </div>
    {link && (
      <Link to={`/category/${link}`} className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
        View All <ArrowRight className="w-4 h-4" />
      </Link>
    )}
  </motion.div>
);

export default SectionHeader;
