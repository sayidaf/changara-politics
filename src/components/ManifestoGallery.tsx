
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const PILLARS = [
  {
    id: "pillar-infrastructure",
    title: "Strategic Infrastructure",
    description: "Modernizing village access roads and connecting our markets to the regional supply chain.",
    tag: "Priority 1"
  },
  {
    id: "pillar-education",
    title: "Empowered Education",
    description: "Investing in TVET centers and digital literacy for the youth of Changara.",
    tag: "Future Ready"
  },
  {
    id: "pillar-healthcare",
    title: "Dignified Healthcare",
    description: "Upgrading sub-dispensaries and ensuring consistent medical supply chains.",
    tag: "Wellness"
  },
  {
    id: "pillar-agriculture",
    title: "Agricultural Wealth",
    description: "Value addition for maize and cassava farmers to maximize local household income.",
    tag: "Economy"
  }
];

export function ManifestoGallery() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4 text-white">The Changara Manifesto</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto font-body text-lg">A strategic roadmap for growth, built on the foundations of community feedback and economic excellence.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PILLARS.map((pillar, index) => {
          const img = PlaceHolderImages.find(p => p.id === pillar.id);
          return (
            <div 
              key={pillar.id}
              className="group relative h-[400px] rounded-xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {img?.imageUrl ? (
                <Image 
                  src={img.imageUrl} 
                  alt={pillar.title} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint={img.imageHint}
                />
              ) : (
                <div className="absolute inset-0 bg-secondary flex items-center justify-center">
                  <span className="text-xs text-muted-foreground uppercase tracking-widest">Image Pending</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute bottom-0 p-6 flex flex-col gap-3">
                <Badge variant="outline" className="w-fit border-accent text-accent font-body uppercase text-[10px] tracking-tighter">
                  {pillar.tag}
                </Badge>
                <h3 className="text-2xl font-headline font-bold text-white">{pillar.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-3 group-hover:line-clamp-none transition-all">
                  {pillar.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
