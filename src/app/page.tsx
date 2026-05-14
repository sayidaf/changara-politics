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
        {/* Hero Section - Balanced Typography & High Impact */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
          {/* Background Video */}
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-20 scale-105 grayscale"
            >
              <source src="https://player.vimeo.com/external/394741364.hd.mp4?s=34017e4776c5b9f78330776b3f94738583c21c7d&profile_id=175&oauth2_token_id=57447761" type="video/mp4" />
            </video>
          </div>

          {/* Vibrant Gradient Overlay - More muted and professional */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-accent/5 z-10" />
          
          <div className="relative z-30 text-center px-4 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-2 shadow-xl ring-1 ring-white/20">
              <Zap className="w-3.5 h-3.5 fill-current" /> Innovative Leadership
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold text-white tracking-tighter leading-[1.1] drop-shadow-2xl">
              Redefining the Future of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-accent">Changara Ward</span>
            </h1>
            
            <p className="text-base md:text-lg text-slate-200 font-body max-w-2xl mx-auto font-medium leading-relaxed opacity-95 drop-shadow-md">
              A bold strategy for economic prosperity and community empowerment. Driven by data, inspired by your vision.
            </p>
            
            <div className="pt-6 flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Button size="lg" className="h-14 px-10 text-base bg-white text-primary font-black hover:bg-accent hover:text-accent-foreground transition-all rounded-full shadow-2xl active:scale-95 group border-none" asChild>
                <Link href="#contribute">
                  Submit Your Vision <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 text-base border-white/20 text-white hover:bg-white/10 backdrop-blur-md rounded-full active:scale-95 font-bold" asChild>
                <Link href="/admin">
                  <LayoutDashboard className="mr-2 w-5 h-5" /> Strategic HQ
                </Link>
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-background via-background/60 to-transparent z-20" />
        </section>

        <div className="relative z-40 -mt-20">
          <ManifestoGallery />
        </div>

        <div id="contribute" className="py-24 relative z-30">
          <VoterFunnel />
        </div>
      </main>

      <footer className="bg-primary py-24 px-6 border-t border-white/5 text-center relative z-30 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <p className="text-accent font-headline text-4xl font-black mb-8 tracking-tighter">CHANGARA DIRECT</p>
          <div className="flex flex-wrap justify-center gap-10 mb-12 text-white/70 text-[11px] font-black uppercase tracking-widest">
            <Link href="#" className="hover:text-accent transition-colors">Strategic Roadmap</Link>
            <Link href="#" className="hover:text-accent transition-colors">The Manifesto</Link>
            <Link href="#" className="hover:text-accent transition-colors">Command Center</Link>
          </div>
          <div className="h-[2px] w-16 bg-accent/40 mx-auto mb-12" />
          <p className="text-muted-foreground/60 text-[10px] uppercase tracking-[0.5em] font-black max-w-md mx-auto leading-loose">
            Official Strategic Engagement Platform <br /> Busia County, Kenya
          </p>
          <div className="mt-16 text-[9px] text-muted-foreground/30 uppercase font-bold tracking-[0.2em]">
              &copy; {new Date().getFullYear()} The Modern Leadership Initiative. Built for Progress.
          </div>
        </div>
        {/* Decorative background for footer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--accent)_0%,_transparent_70%)] opacity-[0.03]" />
      </footer>
    </div>
  );
}