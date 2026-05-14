
"use client";

import { EngagementTicker } from '@/components/EngagementTicker';
import { ManifestoGallery } from '@/components/ManifestoGallery';
import { VoterFunnel } from '@/components/VoterFunnel';
import { MOCK_VOTER_IDEAS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <EngagementTicker ideas={MOCK_VOTER_IDEAS} />
      
      <main className="flex-1">
        {/* Hero Section - Refined & High Impact */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
          {/* Background Video */}
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-40 scale-105"
            >
              <source src="https://player.vimeo.com/external/394741364.hd.mp4?s=34017e4776c5b9f78330776b3f94738583c21c7d&profile_id=175&oauth2_token_id=57447761" type="video/mp4" />
            </video>
          </div>

          {/* Vibrant Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/60 to-accent/20 z-10" />
          
          <div className="relative z-30 text-center px-4 max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-flex items-center gap-2 bg-accent/90 text-accent-foreground px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-2 shadow-lg">
              <Zap className="w-3 h-3 fill-current" /> Leading with Innovation
            </div>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-headline font-extrabold text-white tracking-tighter leading-[1.1] mb-2">
              The Future of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-accent animate-gradient-x">Changara Ward</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-100 font-body max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md opacity-90">
              Transforming local politics through bold strategies and data-driven engagement. Your vision, powered by community.
            </p>
            
            <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="h-14 px-8 text-lg bg-white text-primary font-extrabold hover:bg-accent hover:text-white transition-all rounded-full shadow-xl shadow-accent/20 active:scale-95 group" asChild>
                <Link href="#contribute">
                  Start Your Vision <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/40 text-white hover:bg-white/10 backdrop-blur-xl rounded-full active:scale-95" asChild>
                <Link href="/admin">
                  <LayoutDashboard className="mr-2 w-5 h-5" /> HQ Login
                </Link>
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background via-background/60 to-transparent z-20" />
        </section>

        <div className="relative z-40 -mt-16">
          <ManifestoGallery />
        </div>

        <div id="contribute" className="py-24 relative z-30">
          <VoterFunnel />
        </div>
      </main>

      <footer className="bg-primary py-20 px-6 border-t border-white/10 text-center relative z-30">
        <div className="max-w-7xl mx-auto">
          <p className="text-accent font-headline text-3xl font-extrabold mb-6 tracking-tighter">CHANGARA DIRECT</p>
          <div className="flex justify-center gap-8 mb-10 text-white/70 text-sm font-semibold tracking-wide">
            <Link href="#" className="hover:text-accent transition-colors">Strategic Plan</Link>
            <Link href="#" className="hover:text-accent transition-colors">Manifesto 2027</Link>
            <Link href="#" className="hover:text-accent transition-colors">Contact HQ</Link>
          </div>
          <div className="h-px w-24 bg-accent/30 mx-auto mb-10" />
          <p className="text-muted-foreground text-[10px] uppercase tracking-[0.4em] font-black">Official Strategic Command Center | Busia County</p>
          <div className="mt-12 text-[10px] text-muted-foreground/30 uppercase font-bold tracking-widest">
              &copy; {new Date().getFullYear()} Modern Leadership Project. Built for the Youth, Driven by Data.
          </div>
        </div>
      </footer>
    </div>
  );
}
