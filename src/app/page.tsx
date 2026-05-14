
"use client";

import { EngagementTicker } from '@/components/EngagementTicker';
import { ManifestoGallery } from '@/components/ManifestoGallery';
import { VoterFunnel } from '@/components/VoterFunnel';
import { MOCK_VOTER_IDEAS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <EngagementTicker ideas={MOCK_VOTER_IDEAS} />
      
      <main className="flex-1">
        {/* Hero Section - High Energy & Modern */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
          {/* Vibrant Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/40 to-accent/20 z-10" />
          
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
          >
            <source src="https://player.vimeo.com/external/394741364.hd.mp4?s=34017e4776c5b9f78330776b3f94738583c21c7d&profile_id=175&oauth2_token_id=57447761" type="video/mp4" />
          </video>
          
          <div className="relative z-20 text-center px-4 max-w-5xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 bg-accent/90 text-accent-foreground px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 animate-bounce">
              <Zap className="w-3 h-3 fill-current" /> Leading with Innovation
            </div>
            
            <h1 className="text-6xl md:text-8xl font-headline font-extrabold text-white tracking-tighter leading-none">
              The Future is <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">Changara Ward</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-100 font-body max-w-2xl mx-auto font-medium leading-relaxed">
              Ditching old politics for bold strategies. Your ideas, categorized by AI, powered by community.
            </p>
            
            <div className="pt-10 flex flex-col md:flex-row gap-6 justify-center items-center">
              <Button size="lg" className="h-16 px-12 text-xl bg-white text-primary font-extrabold hover:bg-accent hover:text-white transition-all rounded-full shadow-2xl shadow-accent/20" asChild>
                <a href="#contribute">Start Your Vision</a>
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-10 text-xl border-white/40 text-white hover:bg-white/10 backdrop-blur-md rounded-full" asChild>
                <Link href="/admin">
                  <LayoutDashboard className="mr-2 w-6 h-6" /> HQ Login
                </Link>
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-20" />
        </section>

        <div className="relative z-30 -mt-16">
          <ManifestoGallery />
        </div>

        <div id="contribute" className="py-20">
          <VoterFunnel />
        </div>
      </main>

      <footer className="bg-primary py-16 px-6 border-t border-white/10 text-center">
        <div className="max-w-7xl mx-auto">
          <p className="text-accent font-headline text-3xl font-extrabold mb-4 tracking-tighter">CHANGARA DIRECT</p>
          <div className="flex justify-center gap-8 mb-8 text-white/60 text-sm font-medium">
            <Link href="#" className="hover:text-accent transition-colors">Strategy</Link>
            <Link href="#" className="hover:text-accent transition-colors">Manifesto</Link>
            <Link href="#" className="hover:text-accent transition-colors">Contact</Link>
          </div>
          <p className="text-muted-foreground text-xs uppercase tracking-[0.3em] font-bold">Official Strategic Command Center</p>
          <div className="mt-12 text-[10px] text-muted-foreground/40 uppercase font-bold tracking-widest">
              &copy; {new Date().getFullYear()} Modern Leadership Project. Built for the Youth.
          </div>
        </div>
      </footer>
    </div>
  );
}
