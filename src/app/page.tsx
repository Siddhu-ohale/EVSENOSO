import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import StatsCounter from "@/components/StatsCounter";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTASection from "@/components/CTASection";
import { services } from "@/data/services";
import { products } from "@/data/products";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Product Categories Section */}
      <CategoryGrid />

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Services Section */}
      <section className="py-24 bg-bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Expertise</span>
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              Comprehensive <span className="text-secondary">Engineering</span> Services
            </h2>
            <p className="text-gray-500">From concept to production, we provide end-to-end solutions for your instrumentation and automation needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary pb-1 hover:text-secondary hover:border-secondary transition-all"
            >
              Explore All Services
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Featured Products</span>
              <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4 leading-tight">
                Precision <span className="text-secondary">Instruments</span> for Professionals
              </h2>
            </div>
            <Link
              href="/products"
              className="bg-primary text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-secondary transition-all shadow-lg"
            >
              Browse Catalog
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <StatsCounter />

      {/* Testimonials */}
      <TestimonialSlider />

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
