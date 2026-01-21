import { motion } from 'framer-motion';
import { ArrowRight, Truck, Shield, Clock, Wrench } from 'lucide-react';

const Hero = () => {
  const features = [
    { icon: Truck, text: 'Free Delivery', subtext: 'On orders ₹999+' },
    { icon: Shield, text: 'Genuine Parts', subtext: '100% Authentic' },
    { icon: Clock, text: 'Fast Service', subtext: 'Same Day Dispatch' },
    { icon: Wrench, text: 'Expert Support', subtext: '24/7 Available' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-dark">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 py-16 lg:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              🚗 India's Trusted Auto Parts Store
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
            >
              Quality <span className="text-gradient">Spare Parts</span> for Your Vehicle
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg md:text-xl mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Discover 100+ genuine four-wheeler spare parts at unbeatable prices. 
              From engine components to body parts, we've got you covered.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a href="#products" className="btn-primary flex items-center justify-center gap-2 text-lg">
                Shop Now
                <ArrowRight size={20} />
              </a>
              <a href="#categories" className="btn-outline flex items-center justify-center gap-2 text-lg">
                Browse Categories
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border"
            >
              {[
                { value: '100+', label: 'Products' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '14+', label: 'Years Experience' },
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="font-display text-2xl md:text-3xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main Circle */}
              <div className="absolute inset-0 bg-gradient-card rounded-full border border-border animate-pulse-glow" />
              
              {/* Inner Circle */}
              <div className="absolute inset-8 bg-gradient-primary rounded-full opacity-10" />
              
              {/* Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-48 h-48 md:w-64 md:h-64"
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full text-primary/30">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                  </svg>
                </motion.div>
                <div className="absolute">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Wrench size={80} className="text-primary md:w-24 md:h-24" />
                  </motion.div>
                </div>
              </div>

              {/* Floating Parts Icons */}
              {[
                { icon: '⚙️', position: 'top-0 left-1/4' },
                { icon: '🔧', position: 'top-1/4 right-0' },
                { icon: '🛞', position: 'bottom-1/4 right-0' },
                { icon: '🔩', position: 'bottom-0 left-1/4' },
                { icon: '💡', position: 'top-1/4 left-0' },
                { icon: '🔋', position: 'bottom-1/4 left-0' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className={`absolute ${item.position} w-12 h-12 md:w-16 md:h-16 bg-card rounded-xl border border-border flex items-center justify-center text-2xl md:text-3xl shadow-card animate-float`}
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  {item.icon}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Features Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 lg:mt-24"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-gradient-card rounded-xl p-4 lg:p-6 border border-border flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
                <feature.icon className="text-primary" size={24} />
              </div>
              <div>
                <div className="font-semibold text-foreground">{feature.text}</div>
                <div className="text-sm text-muted-foreground">{feature.subtext}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
