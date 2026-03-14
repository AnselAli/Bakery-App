import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Wheat, Clock, Heart, Truck } from "lucide-react";

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1920')",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 animate-fade-in">
            Fresh From the Oven
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-100">
            Artisan breads, delicate pastries, and decadent cakes baked fresh daily with love and tradition.
          </p>
          <Link href="/catalog">
            <Button size="lg" className="text-lg px-8">
              Shop Fresh Bakes
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* About Section*/}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft">
              <img 
                src="https://imgur.com/UGjQ63y.jpg" 
                alt="Our bakery" 
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <div className="text-[#D4A574] font-medium mb-2">Our Story</div>
              <h2 className="text-4xl font-serif font-bold text-[#8B4513] mb-6">
                Baking Happiness Since 2010
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Artisan Bakery began with a simple dream: to bring the authentic taste of traditional European baking to our community. What started as a small family kitchen has grown into a beloved local institution.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Every morning at 4 AM, our bakers begin crafting each loaf, pastry, and cake by hand. We use time-honored techniques passed down through generations, combined with the finest organic ingredients sourced from local farms.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#8B4513] mb-1">15+</div>
                  <div className="text-sm text-gray-600">Years of Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#8B4513] mb-1">50K+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#8B4513] mb-1">100%</div>
                  <div className="text-sm text-gray-600">Organic Ingredients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#8B4513] mb-1">Daily</div>
                  <div className="text-sm text-gray-600">Fresh Baked</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#FDF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#8B4513] mb-4">
              Why Choose Our Bakery
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're committed to quality, tradition, and bringing joy through every bite.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl bg-white/50">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#8B4513] rounded-full flex items-center justify-center">
                <Wheat className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#8B4513] mb-2">Premium Ingredients</h3>
              <p className="text-gray-600">We use only the finest organic flours, Belgian chocolate, and farm-fresh eggs.</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/50">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#8B4513] rounded-full flex items-center justify-center">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#8B4513] mb-2">Baked Fresh Daily</h3>
              <p className="text-gray-600">Every item is baked fresh each morning, ensuring maximum flavor and quality.</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/50">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#8B4513] rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#8B4513] mb-2">Made with Love</h3>
              <p className="text-gray-600">Our bakers put their heart into every creation, following time-honored recipes.</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/50">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#8B4513] rounded-full flex items-center justify-center">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#8B4513] mb-2">Local Delivery</h3>
              <p className="text-gray-600">Fresh baked goods delivered to your door within hours of coming out of the oven.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}