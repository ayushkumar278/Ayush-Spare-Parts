import { motion } from 'framer-motion';
import { ShoppingCart, Star, Package } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} added to cart!`, {
      description: `₹${product.price.toLocaleString('en-IN')}`,
    });
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: (index % 12) * 0.05 }}
      whileHover={{ y: -8 }}
      className="product-card group"
    >
      {/* Image */}
      <div className="relative aspect-square bg-secondary/50 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <Package className="w-16 h-16 text-muted-foreground/50 group-hover:text-primary/50 transition-colors" />
        </div>
        
        {/* Badges */}
        {product.isNew && <span className="badge-new">NEW</span>}
        {product.isSale && <span className="badge-sale">-{discount}%</span>}

        {/* Quick Add Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={18} />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </motion.button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Brand & Part Number */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary">{product.brand}</span>
          <span className="text-xs text-muted-foreground">#{product.partNumber}</span>
        </div>

        {/* Name */}
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 h-12 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="text-sm font-medium">{product.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-foreground">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <span className={`text-xs font-medium ${product.inStock ? 'text-green-500' : 'text-destructive'}`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
