import { Link } from 'wouter';
import { Leaf, AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-canvas px-4">
      <Leaf size={48} className="text-brand-500 mb-6" />
      <div className="flex items-center gap-3 mb-4">
        <AlertCircle className="text-brand-500" size={28} />
        <h1 className="text-3xl font-[Manrope] font-bold text-ink">Page Not Found</h1>
      </div>
      <p className="text-muted text-lg mb-8 text-center max-w-sm">
        The page you're looking for doesn't exist. Let's get you back to your wellness journey.
      </p>
      <Link
        href="/"
        className="px-8 py-3 bg-brand-500 text-white rounded-full font-semibold hover:bg-brand-600 active:scale-95 transition-all"
      >
        Back to Home
      </Link>
    </div>
  );
}
