import { Hero } from '@/components/hero';
import { Logos } from "@/components/logos";

export default function Home() {
  return (
    <main className="w-full flex flex-col">
      <Hero
        heading="AI-Powered SaaS Development, Without headaches"
        description="From MVP to scale, we handle the tech so you can focus on growth."
        image={{
          src: 'https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg',
          alt: 'Hero section demo image showing interface components',
        }}
      />
     <Logos /> 
    </main>
  );
}
