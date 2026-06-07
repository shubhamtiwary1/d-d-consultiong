import { motion } from 'framer-motion';
import { Zap, DollarSign, Award, Clock } from 'lucide-react';

/**
 * Why Choose Us Section - Corporate Minimalism Design
 * Icon-based benefits with hover animations
 */

interface Benefit {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    id: 1,
    icon: <Zap size={32} />,
    title: 'Personalized Consultancy',
    description: 'Tailored solutions designed specifically for your business needs and goals.',
  },
  {
    id: 2,
    icon: <DollarSign size={32} />,
    title: 'Affordable Premium Pricing',
    description: 'Expert-level services at competitive rates without compromising quality.',
  },
  {
    id: 3,
    icon: <Award size={32} />,
    title: 'Expert-Led Execution',
    description: 'Certified professionals with proven track records in compliance and advisory.',
  },
  {
    id: 4,
    icon: <Clock size={32} />,
    title: 'Fast & Reliable Turnaround',
    description: 'Quick delivery without sacrificing accuracy or attention to detail.',
  },
];

export default function WhyChooseUsSection() {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="why-us" className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            We combine expertise, affordability, and dedication to deliver exceptional results for every client.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.id}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 group"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors duration-300">
                <div className="text-accent">
                  {benefit.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-white/80 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-white/80 mb-6">
            Ready to transform your compliance journey?
          </p>
          <motion.button
            className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.querySelector('#contact');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Start Your Free Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
