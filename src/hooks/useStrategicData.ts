
import { useMemo } from 'react';
import { VoterIdea, WARD_LOCATIONS } from '@/lib/types';

export function useStrategicData(ideas: VoterIdea[]) {
  const engagementStats = useMemo(() => {
    const villageStats: Record<string, number> = {};
    const subLocationStats: Record<string, number> = {};
    
    // Initialize all villages with zero
    WARD_LOCATIONS.forEach(sl => {
      subLocationStats[sl.name] = 0;
      sl.villages.forEach(v => {
        villageStats[v] = 0;
      });
    });

    // Count submissions
    ideas.forEach(idea => {
      villageStats[idea.village] = (villageStats[idea.village] || 0) + 1;
      subLocationStats[idea.subLocation] = (subLocationStats[idea.subLocation] || 0) + 1;
    });

    const coldZones = Object.entries(villageStats)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.count - b.count);

    return {
      totalSubmissions: ideas.length,
      villagesReached: Object.values(villageStats).filter(v => v > 0).length,
      totalVillages: Object.keys(villageStats).length,
      villageStats,
      subLocationStats,
      coldZones
    };
  }, [ideas]);

  return engagementStats;
}
