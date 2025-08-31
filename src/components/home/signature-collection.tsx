import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { SIGNATURE_COLLECTION } from '@/lib/constants';
import { Card, CardContent } from '@/components/ui/card';

export default function SignatureCollection() {
  return (
    <section className="bg-secondary/50 dark:bg-card py-16 sm:py-24">
      <div className="container max-w-screen-2xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {SIGNATURE_COLLECTION.name}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {SIGNATURE_COLLECTION.description}
            </p>
            <Button
              variant="link"
              className="mt-6 px-0 text-lg group"
            >
              Discover the Collection
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {SIGNATURE_COLLECTION.items.slice(0, 2).map((item, index) => (
              <div
                key={item.id}
                className={`group ${index === 0 ? 'mt-0' : 'mt-12'}`}
              >
                <Card className="overflow-hidden border-none shadow-lg">
                  <CardContent className="p-0 relative aspect-[4/5]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={800}
                      height={1000}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={item.hint}
                    />
                  </CardContent>
                </Card>
                <div className="pt-4">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-muted-foreground">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
