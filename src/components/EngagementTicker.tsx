
"use client";

import { useStrategicData } from '@/hooks/useStrategicData';
import { VoterIdea } from '@/lib/types';
import { Users, MapPin, Globe } from 'lucide-react';

export function EngagementTicker({ ideas }: { ideas: VoterIdea[] }) {
  const stats = useStrategicData(ideas);

  return (
    <div className="sticky top-0 z-50 w-full bg-primary/95 backdrop-blur-md border-b border-white/10 shadow-xl overflow-hidden py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 animate-in fade-in duration-500">
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Live Strategic Data</span>
        </div>
        <div className="flex gap-6 overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Users className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold">{stats.totalSubmissions}</span>
            <span className="text-xs text-muted-foreground uppercase">Ideas Submitted</span>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Globe className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold">{stats.villagesReached}/{stats.totalVillages}</span>
            <span className="text-xs text-muted-foreground uppercase">Villages Engaged</span>
          </div>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <MapPin className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold">Changara Ward</span>
            <span className="text-xs text-muted-foreground uppercase">Busia, Kenya</span>
          </div>
        </div>
      </div>
    </div>
  );
}
