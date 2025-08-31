import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { FEATURED_PRODUCTS } from '@/lib/constants';

export default function FeaturedProducts() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container max-w-screen-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center tracking-tight">
          Featured Products
        </h2>
        <p className="mt-4 text-lg text-center text-muted-foreground max-w-2xl mx-auto">
          Handpicked for their exceptional quality and design, these pieces
          represent the core of our collection.
        </p>
        <div className="mt-12">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {FEATURED_PRODUCTS.map((product) => (
                <CarouselItem
                  key={product.id}
                  className="md:basis-1/2 lg:basis-1/4"
                >
                  <div className="p-1">
                    <Card className="overflow-hidden border-none shadow-none bg-transparent group">
                      <CardContent className="p-0 relative aspect-[3/4] flex items-center justify-center">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={600}
                          height={800}
                          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={product.hint}
                        />
                      </CardContent>
                      <div className="pt-4">
                        <h3 className="font-semibold text-lg">{product.name}</h3>
                        <p className="text-muted-foreground">{product.price}</p>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden lg:flex" />
            <CarouselNext className="hidden lg:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
