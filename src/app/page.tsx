
"use client";

import { EngagementTicker } from '@/components/EngagementTicker';
import { ManifestoGallery } from '@/components/ManifestoGallery';
import { VoterFunnel } from '@/components/VoterFunnel';
import { MOCK_VOTER_IDEAS } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { LayoutDashboard } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <EngagementTicker ideas={MOCK_VOTER_IDEAS} />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-primary/40 z-10" />
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          >
            <source src="https://player.vimeo.com/external/394741364.hd.mp4?s=34017e4776c5b9f78330776b3f94738583c21c7d&profile_id=175&oauth2_token_id=57447761" type="video/mp4" />
          </video>
          
          <div className="relative z-20 text-center px-4 max-w-4xl mx-auto space-y-6">
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-white tracking-tight leading-tight">
              A Strategic Voice for <span className="text-accent">Changara Ward</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 font-body max-w-2xl mx-auto">
              Professional leadership. Measured results. Community-driven strategy.
            </p>
            <div className="pt-8 flex flex-col md:flex-row gap-4 justify-center">
              <Button size="lg" className="h-16 px-10 text-xl bg-accent text-accent-foreground font-bold hover:scale-105 transition-transform" asChild>
                <a href="#contribute">Contribute Your Idea</a>
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-10 text-xl border-white/20 text-white hover:bg-white/10" asChild>
                <Link href="/admin">
                  <LayoutDashboard className="mr-2 w-6 h-6" /> Admin Login
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <ManifestoGallery />

        <div id="contribute">
          <VoterFunnel />
        </div>
      </main>

      <footer className="bg-primary py-12 px-6 border-t border-white/10 text-center">
        <p className="text-accent font-headline text-2xl font-bold mb-2">Changara Direct</p>
        <p className="text-muted-foreground text-sm uppercase tracking-widest">A Corporate Strategic Voter Portal</p>
        <div className="mt-8 text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} Strategic Campaign HQ. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
