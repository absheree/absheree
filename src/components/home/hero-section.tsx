import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-primary-foreground">
      <Image
        src="https://picsum.photos/1920/1080"
        alt="Elegant modest fashion"
        fill
        className="object-cover brightness-50"
        priority
        data-ai-hint="elegant fashion"
      />
      <div className="relative z-10 text-center p-4">
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight">
          Elegance Redefined
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl">
          Discover a curated world of modest fashion where timeless style meets
          contemporary design.
        </p>
        <Button
          size="lg"
          className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90 group"
        >
          Explore the Collection
          <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </section>
  );
}
