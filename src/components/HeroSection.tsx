import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

/**
 * Hero Section - Corporate Minimalism Design
 * Split-screen layout: text on left (60%), imagery on right (40%)
 * Deep Blue (#0A2540) primary color with white text
 * Smooth fade-in-up animations on load
 */

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  return (
    <section
      id="home"
      className="relative min-h-screen bg-white flex items-center overflow-hidden"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          className="flex flex-col gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Subheading */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 w-fit"
          >
            <div className="w-2 h-2 bg-accent rounded-full" />
            <span className="text-sm font-semibold text-accent uppercase tracking-wide">
              Trusted by 1000+ Clients
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl lg:text-6xl font-bold text-primary leading-tight"
          >
            Empowering Businesses.
            <br />
            <span className="text-accent">Simplifying Compliance.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-foreground/80 leading-relaxed max-w-lg"
          >
            Expert tax, GST, and compliance solutions designed for individuals, startups, and growing businesses. We simplify complex regulations so you can focus on growth.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-lg flex items-center gap-2 w-full sm:w-auto justify-center"
                onClick={() => {
                  const element = document.querySelector('#contact');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book Free Consultation
                <ArrowRight size={18} />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary/5 font-semibold px-8 py-3 rounded-lg w-full sm:w-auto justify-center"
                onClick={() => {
                  const element = document.querySelector('#services');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Our Services
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-6 pt-8 border-t border-border"
          >
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-bold text-primary">1000+</span>
              <span className="text-sm text-foreground/60">Happy Clients</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-bold text-primary">100%</span>
              <span className="text-sm text-foreground/60">Compliance Rate</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="relative hidden lg:block"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            {/* Decorative background shape */}
            <div className="absolute -inset-4 bg-accent/10 rounded-3xl blur-3xl" />

            {/* Hero Image */}
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663516217511/JE6WhUwDGdjhzHuVjmHhr8/hero-background-dwggHm64BkRmRvCMAa4kBv.webp"
              alt="Professional consulting team"
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
            />

            {/* Floating accent card */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 max-w-xs"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <span className="text-accent font-bold">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Expert Guidance</p>
                  <p className="text-foreground/60 text-xs">24/7 Support Available</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
