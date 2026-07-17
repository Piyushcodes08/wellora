import React, { lazy, Suspense } from 'react';

// Eagerly loaded above-the-fold components
import { SiteHeader } from '@/components/SiteHeader';
import { HeroSection } from '@/components/HeroSection';
import { CartDrawer } from '@/components/CartDrawer';
import { SiteFooter } from '@/components/SiteFooter';

// Lazy loaded below-the-fold components
const CategorySection = lazy(() => import('@/components/CategorySection').then(m => ({ default: m.CategorySection })));
const TabbedProductCarousel = lazy(() => import('@/components/TabbedProductCarousel').then(m => ({ default: m.TabbedProductCarousel })));
const SolutionFinder = lazy(() => import('@/components/SolutionFinder').then(m => ({ default: m.SolutionFinder })));
const RoutineSection = lazy(() => import('@/components/RoutineSection').then(m => ({ default: m.RoutineSection })));
const SeasonalProductSection = lazy(() => import('@/components/SeasonalProductSection').then(m => ({ default: m.SeasonalProductSection })));
const IngredientSection = lazy(() => import('@/components/IngredientSection').then(m => ({ default: m.IngredientSection })));
const BrandPhilosophySection = lazy(() => import('@/components/BrandPhilosophySection').then(m => ({ default: m.BrandPhilosophySection })));
const CredibilitySection = lazy(() => import('@/components/CredibilitySection').then(m => ({ default: m.CredibilitySection })));
const CustomerStoriesSection = lazy(() => import('@/components/CustomerStoriesSection').then(m => ({ default: m.CustomerStoriesSection })));
const ExpertContentSection = lazy(() => import('@/components/ExpertContentSection').then(m => ({ default: m.ExpertContentSection })));
const NewsletterSection = lazy(() => import('@/components/NewsletterSection').then(m => ({ default: m.NewsletterSection })));

const FallbackPlaceholder = () => <div className="py-24 bg-canvas animate-pulse" />;

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <SiteHeader />
      <CartDrawer />
      
      <main className="flex-1">
        <HeroSection />
        
        <Suspense fallback={<FallbackPlaceholder />}>
          <CredibilitySection />
          <CategorySection />
          <TabbedProductCarousel />
          <SolutionFinder />
          <RoutineSection />
          <SeasonalProductSection />
          <BrandPhilosophySection />
          <IngredientSection />
          <CustomerStoriesSection />
          <ExpertContentSection />
          <NewsletterSection />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
};
