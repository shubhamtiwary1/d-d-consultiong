import { motion } from 'framer-motion';
import { FileText, Building2, Briefcase, TrendingUp, Shield, Users } from 'lucide-react';

/**
 * Services Section - Corporate Minimalism Design
 * 3-column grid with animated service cards
 * Each card has hover lift effect and smooth transitions
 */

interface Service {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    id: 1,
    icon: <FileText size={32} />,
    title: 'Tax & ITR Filing',
    description: 'Expert income tax return filing with complete compliance and maximum deductions.',
  },
  {
    id: 2,
    icon: <Building2 size={32} />,
    title: 'MSME Registration',
    description: 'Seamless business registration and compliance setup for small enterprises.',
  },
  {
    id: 3,
    icon: <Briefcase size={32} />,
    title: 'GST & Compliance',
    description: 'Complete GST registration, returns, and ongoing compliance management.',
  },
  {
    id: 4,
    icon: <TrendingUp size={32} />,
    title: 'Business Advisory',
    description: 'Strategic guidance for growth, expansion, and financial optimization.',
  },
  {
    id: 5,
    icon: <Shield size={32} />,
    title: 'Financial Planning',
    description: 'Comprehensive financial strategies tailored to your business goals.',
  },
  {
    id: 6,
    icon: <Users size={32} />,
    title: 'Compliance Management',
    description: 'End-to-end regulatory compliance and documentation support.',
  },
];

export default function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-accent rounded-full" />
            <span className="text-sm font-semibold text-accent uppercase tracking-wide">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
            Best Solutions For Your Business
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Comprehensive consulting services designed to simplify compliance and accelerate your business growth.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-border group"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors duration-300">
                <div className="text-primary group-hover:text-accent transition-colors duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-primary mb-3">
                {service.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Learn More Link */}
              <motion.button
                className="text-accent font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                whileHover={{ x: 4 }}
              >
                Learn More →
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
