import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Package } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

const Cart = () => {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  const handleRemove = (id: number, name: string) => {
    removeItem(id);
    toast.info(`${name} removed from cart`);
  };

  const handleCheckout = () => {
    toast.success('Proceeding to checkout...', {
      description: `Total: ₹${totalPrice.toLocaleString('en-IN')}`,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[400px] lg:w-[450px] bg-card border-l border-border z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-4 lg:p-6 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-primary" size={24} />
                <h2 className="font-display text-xl lg:text-2xl font-bold">Shopping Cart</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 lg:p-6">
              {items.length > 0 ? (
                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="bg-secondary/50 rounded-xl p-4 flex gap-4"
                      >
                        {/* Image */}
                        <div className="w-20 h-20 bg-card rounded-lg flex items-center justify-center shrink-0">
                          <Package className="w-8 h-8 text-muted-foreground" />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-semibold text-foreground line-clamp-1">
                                {item.name}
                              </h3>
                              <p className="text-xs text-muted-foreground">{item.brand}</p>
                            </div>
                            <button
                              onClick={() => handleRemove(item.id, item.name)}
                              className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 bg-card rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-8 text-center font-medium">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 bg-card rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              <div className="font-bold text-foreground">
                                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                ₹{item.price.toLocaleString('en-IN')} each
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center"
                >
                  <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
                  <h3 className="font-display text-xl font-bold mb-2">Your cart is empty</h3>
                  <p className="text-muted-foreground mb-6">
                    Add some spare parts to get started!
                  </p>
                  <button onClick={() => setIsOpen(false)} className="btn-primary">
                    Continue Shopping
                  </button>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 lg:p-6 border-t border-border bg-background/50">
                {/* Subtotal */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className={totalPrice >= 999 ? 'text-green-500 font-semibold' : 'font-semibold'}>
                    {totalPrice >= 999 ? 'FREE' : '₹99'}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-6 pt-4 border-t border-border">
                  <span className="font-display text-lg font-bold">Total</span>
                  <span className="font-display text-2xl font-bold text-gradient">
                    ₹{(totalPrice + (totalPrice >= 999 ? 0 : 99)).toLocaleString('en-IN')}
                  </span>
                </div>

                {/* Actions */}
                <button onClick={handleCheckout} className="btn-primary w-full mb-3">
                  Proceed to Checkout
                </button>
                <button
                  onClick={clearCart}
                  className="w-full text-center text-sm text-muted-foreground hover:text-destructive transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
