import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

/**
 * About Section - Corporate Minimalism Design
 * Features company mission, values, and founder profiles
 * Asymmetric layout with professional imagery
 */

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const values = [
    { icon: '✓', title: 'Trust', description: 'Your confidence is our foundation' },
    { icon: '✓', title: 'Integrity', description: 'Ethical practices in all dealings' },
    { icon: '✓', title: 'Accuracy', description: 'Precision in every detail' },
    { icon: '✓', title: 'Client-First', description: 'Your success is our priority' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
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
              About Us
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
            Leading Consultancy Partner
          </h2>
        </motion.div>

        {/* Company Overview */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Dubey & Dubey Co. is a professionally managed consultancy firm dedicated to providing expert tax, compliance, and business advisory services. With over 15 years of experience, we've helped thousands of individuals and businesses navigate India's complex regulatory landscape.
            </p>

            <div className="bg-primary/5 rounded-lg p-6 border-l-4 border-accent">
              <h3 className="text-xl font-bold text-primary mb-3">Our Mission</h3>
              <p className="text-foreground/80">
                To simplify compliance and enable business growth by providing accessible, expert-level consulting services that empower our clients to succeed.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-primary text-sm">{value.title}</p>
                    <p className="text-foreground/60 text-xs">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            variants={itemVariants}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/5 rounded-2xl" />
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663516217511/JE6WhUwDGdjhzHuVjmHhr8/service-icon-background-o7w4bE79nzEJHCJMQWUGTw.webp"
                alt="Company values"
                className="relative rounded-xl w-full h-auto"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Founders Section */}
        <motion.div
          className="border-t border-border pt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
              Meet Our Founders
            </h3>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Visionary leaders dedicated to transforming how businesses handle compliance and growth.
            </p>
          </motion.div>

          {/* Founders Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Founder 1 */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-white to-secondary/20 rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
              whileHover={{ y: -4 }}
            >
              <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-bold">
                VD
              </div>
              <h4 className="text-2xl font-bold text-primary text-center mb-2">
                Viraj Dubey
              </h4>
              <p className="text-accent font-semibold text-center mb-4">Founder & CEO</p>
              <p className="text-foreground/80 text-center leading-relaxed">
                Visionary leader with deep expertise in tax strategy, regulatory compliance, and business transformation. Viraj brings 4+ years of industry experience and a passion for simplifying complex compliance processes.
              </p>
            </motion.div>

            {/* Founder 2 */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-white to-secondary/20 rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
              whileHover={{ y: -4 }}
            >
              <div className="w-24 h-24 bg-accent rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-bold">
                SD
              </div>
              <h4 className="text-2xl font-bold text-primary text-center mb-2">
                Shreya Dubey
              </h4>
              <p className="text-accent font-semibold text-center mb-4">Co-Founder & COO</p>
              <p className="text-foreground/80 text-center leading-relaxed">
                Client-focused operations specialist with expertise in relationship management and seamless service delivery. Shreya ensures every client receives personalized attention and exceptional support.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
