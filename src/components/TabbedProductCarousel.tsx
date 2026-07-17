import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useUIStore } from '../store/uiStore';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'wouter';
import useEmblaCarousel from 'embla-carousel-react';

const tabs = ['Best Sellers', 'New Launches', 'Trending', 'Value Combos'];

export const TabbedProductCarousel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Best Sellers');
  const { addItem } = useCartStore();
  const { toggle, isWishlisted } = useWishlistStore();
  const { setQuickViewProduct, setCartOpen } = useUIStore();
  const { toast } = useToast();
  
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: 'start',
    skipSnaps: false,
    dragFree: true,
    containScroll: 'trimSnaps',
  });

  const filteredProducts = products.filter(p => {
    if (activeTab === 'Best Sellers') return p.badge === 'Best Seller' || p.rating >= 4.8;
    if (activeTab === 'New Launches') return p.badge === 'New' || p.id.includes('gel');
    if (activeTab === 'Trending') return p.badge === 'Trending' || p.reviewCount > 500;
    return p.discount > 24; // Value Combos mockup
  });

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, 1);
    toast({
      title: "Added to Cart",
      description: `${product.name} is now in your cart.`,
      duration: 3000,
    });
    setCartOpen(true);
  };

  return (
    <section className="py-20 bg-canvas overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar mb-10 gap-8 border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-lg font-[Manrope] font-semibold whitespace-nowrap transition-colors relative ${
                activeTab === tab ? 'text-brand-500' : 'text-muted hover:text-ink'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-brand-500"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4 py-4 sm:gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, idx) => (
                  <motion.div
                    key={`${activeTab}-${product.id}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="flex-[0_0_78%] min-w-0 group xs:flex-[0_0_60%] sm:flex-[0_0_46%] md:flex-[0_0_33%] lg:flex-[0_0_24%]"
                  >
                    <div className="bg-white rounded-2xl p-3 border border-border hover:shadow-xl transition-all duration-300 relative flex flex-col h-full">
                      
                      {/* Image & Badges */}
                      <Link href={`/product/${product.slug}`} className="block relative aspect-square rounded-xl overflow-hidden bg-canvas mb-4">
                        <img 
                          src={product.images[0]} 
                          alt={product.name}
                          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                        />
                        <img 
                          src={product.hoverImage} 
                          alt={product.name}
                          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                        
                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                          {product.badge && (
                            <span className="px-2.5 py-1 bg-white text-ink text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                              {product.badge}
                            </span>
                          )}
                          {product.discount > 0 && (
                            <span className="px-2.5 py-1 bg-accent-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                              {product.discount}% OFF
                            </span>
                          )}
                        </div>

                        {/* Quick Actions (Hover) */}
                        <div className="absolute right-3 top-3 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                          <button 
                            onClick={(e) => { e.preventDefault(); toggle(product.id); }}
                            className={`p-2 rounded-full shadow-md transition-colors ${
                              isWishlisted(product.id) ? 'bg-brand-50 text-brand-500' : 'bg-white text-muted hover:text-brand-500'
                            }`}
                          >
                            <Heart size={18} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
                          </button>
                          <button 
                            onClick={(e) => { e.preventDefault(); setQuickViewProduct(product); }}
                            className="p-2 bg-white text-muted hover:text-brand-500 rounded-full shadow-md transition-colors"
                          >
                            <Eye size={18} />
                          </button>
                        </div>
                        
                        {product.isSoldOut && (
                          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                            <span className="px-4 py-2 bg-ink text-white font-bold tracking-wider uppercase text-sm rounded-full">Sold Out</span>
                          </div>
                        )}
                      </Link>

                      {/* Info */}
                      <div className="flex-1 flex flex-col">
                        <div className="flex items-center gap-1 text-xs text-accent-500 mb-2">
                          <Star size={12} fill="currentColor" />
                          <span className="font-medium text-ink">{product.rating}</span>
                          <span className="text-muted">({product.reviewCount})</span>
                        </div>
                        
                        <Link href={`/product/${product.slug}`} className="block">
                          <h3 className="font-[Manrope] font-bold text-ink mb-1 line-clamp-1">{product.name}</h3>
                          <p className="text-sm text-muted line-clamp-1 mb-3">{product.tagline}</p>
                        </Link>
                        
                        <div className="mt-auto">
                          <div className="flex items-end gap-2 mb-4">
                            <span className="text-lg font-bold text-ink">₹{product.price}</span>
                            <span className="text-sm text-muted line-through mb-0.5">₹{product.mrp}</span>
                          </div>
                          
                          {product.isSoldOut ? (
                            <button className="w-full py-2.5 bg-canvas text-ink border border-border rounded-xl font-semibold hover:bg-border transition-colors">
                              Notify Me
                            </button>
                          ) : (
                            <button 
                              onClick={(e) => handleAddToCart(product, e)}
                              className="w-full py-2.5 bg-brand-50 text-brand-700 border border-brand-100 rounded-xl font-semibold hover:bg-brand-500 hover:text-white hover:border-brand-500 transition-all flex justify-center items-center gap-2 group/btn"
                            >
                              Add to Cart <ShoppingBag size={16} className="transition-transform group-hover/btn:scale-110" />
                            </button>
                          )}
                        </div>
                      </div>
                      
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
          
          {/* Carousel Controls */}
          <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 -left-4 -right-4 justify-between pointer-events-none z-10">
            <button 
              onClick={() => emblaApi?.scrollPrev()}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg border border-border flex items-center justify-center text-ink hover:text-brand-500 hover:scale-110 transition-all pointer-events-auto"
            >
              ←
            </button>
            <button 
              onClick={() => emblaApi?.scrollNext()}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg border border-border flex items-center justify-center text-ink hover:text-brand-500 hover:scale-110 transition-all pointer-events-auto"
            >
              →
            </button>
          </div>

          {/* Mobile swipe hint */}
          <p className="mt-3 text-center text-xs font-semibold uppercase tracking-widest text-muted md:hidden">
            Swipe to browse
          </p>
        </div>

      </div>
    </section>
  );
};
