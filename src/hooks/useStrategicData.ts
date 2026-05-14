
import { useMemo } from 'react';
import { VoterIdea, WARD_LOCATIONS } from '@/lib/types';

export function useStrategicData(ideas: VoterIdea[]) {
  const engagementStats = useMemo(() => {
    const villageStats: Record<string, number> = {};
    const subLocationStats: Record<string, number> = {};
    const categoryStats: Record<string, number> = {
      'Infrastructure': 0,
      'Education': 0,
      'Healthcare': 0,
      'Agriculture': 0,
      'Security': 0,
      'Economy': 0,
      'Other': 0
    };
    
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
      if (idea.category && categoryStats[idea.category] !== undefined) {
        categoryStats[idea.category]++;
      } else {
        categoryStats['Other']++;
      }
    });

    const coldZones = Object.entries(villageStats)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.count - b.count);

    const chartData = Object.entries(categoryStats).map(([name, value]) => ({
      name,
      value,
      fill: `var(--color-${name.toLowerCase()})`
    }));

    return {
      totalSubmissions: ideas.length,
      villagesReached: Object.values(villageStats).filter(v => v > 0).length,
      totalVillages: Object.keys(villageStats).length,
      villageStats,
      subLocationStats,
      categoryStats,
      coldZones,
      chartData
    };
  }, [ideas]);

  return engagementStats;
}
