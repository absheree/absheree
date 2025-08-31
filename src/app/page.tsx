import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/home/hero-section';
import FeaturedProducts from '@/components/home/featured-products';
import SignatureCollection from '@/components/home/signature-collection';
import OutfitGenerator from '@/components/ai/outfit-generator';
import Chatbot from '@/components/ai/chatbot';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <FeaturedProducts />
        <SignatureCollection />
        <OutfitGenerator />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
