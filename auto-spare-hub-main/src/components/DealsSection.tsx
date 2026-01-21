import { motion } from 'framer-motion';
import { Clock, Zap, TrendingUp } from 'lucide-react';
import { featuredProducts, bestSellers } from '@/data/products';
import ProductCard from './ProductCard';

const DealsSection = () => {
  return (
    <section id="deals" className="py-12 lg:py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Flash Deals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/20 rounded-xl">
                <Zap className="text-primary" size={28} />
              </div>
              <div>
                <h2 className="font-display text-2xl lg:text-3xl font-bold">
                  Flash <span className="text-gradient">Deals</span>
                </h2>
                <p className="text-muted-foreground">Limited time offers - Grab them now!</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-destructive/20 rounded-full">
              <Clock className="text-destructive" size={18} />
              <span className="text-sm font-medium text-destructive">Ends in 24:00:00</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {featuredProducts.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Best Sellers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-primary/20 rounded-xl">
              <TrendingUp className="text-primary" size={28} />
            </div>
            <div>
              <h2 className="font-display text-2xl lg:text-3xl font-bold">
                Best <span className="text-gradient">Sellers</span>
              </h2>
              <p className="text-muted-foreground">Most popular products this month</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {bestSellers.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DealsSection;
