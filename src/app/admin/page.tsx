
"use client";

import { useState } from 'react';
import { useStrategicData } from '@/hooks/useStrategicData';
import { MOCK_VOTER_IDEAS } from '@/lib/mock-data';
import { WARD_LOCATIONS, VoterIdea } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Phone, MessageSquare, AlertTriangle, ArrowLeft, BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import { summarizeVillageGrievances } from '@/ai/flows/summarize-village-grievances';

export default function AdminDashboard() {
  const [selectedVillage, setSelectedVillage] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [summarizing, setSummarizing] = useState(false);
  
  const ideas = MOCK_VOTER_IDEAS;
  const stats = useStrategicData(ideas);

  const handleSummarize = async (villageName: string) => {
    setSummarizing(true);
    const villageIdeas = ideas.filter(i => i.village === villageName).map(i => i.idea);
    try {
      const result = await summarizeVillageGrievances({ villageName, grievances: villageIdeas });
      setSummary(result.summary);
      setSelectedVillage(villageName);
    } catch (e) {
      console.error(e);
    } finally {
      setSummarizing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <header className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <Link href="/" className="flex items-center text-accent hover:underline mb-2">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Portal
          </Link>
          <h1 className="text-3xl font-headline font-bold text-white">Mheshimiwa's Action Dashboard</h1>
          <p className="text-muted-foreground">Strategic surveillance of Changara Ward engagement density.</p>
        </div>
        <div className="flex gap-4">
          <Card className="bg-primary/50 border-accent/20">
            <CardContent className="py-3 px-6 text-center">
              <p className="text-xs uppercase text-muted-foreground font-bold">Total Reach</p>
              <p className="text-2xl font-bold text-accent">{Math.round((stats.villagesReached / stats.totalVillages) * 100)}%</p>
            </CardContent>
          </Card>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cold Zone Analytics */}
        <Card className="lg:col-span-4 border-white/5 bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Cold Zone Analytics
            </CardTitle>
            <CardDescription>Areas requiring immediate campaign attention.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {stats.coldZones.slice(0, 8).map((zone) => (
              <div key={zone.name} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold">{zone.name}</span>
                  <span className="text-muted-foreground">{zone.count} Submissions</span>
                </div>
                <Progress value={(zone.count / 10) * 100} className="h-2 bg-secondary" />
                {zone.count < 2 && (
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-7 text-[10px] p-0 text-destructive uppercase tracking-widest font-bold"
                        onClick={() => handleSummarize(zone.name)}
                    >
                        Review Grievances
                    </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Voter Feed */}
        <div className="lg:col-span-8 space-y-8">
          {summary && (
            <Card className="border-accent bg-accent/5 animate-in slide-in-from-top-4">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-accent flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5" />
                    AI Intelligence Summary: {selectedVillage}
                  </CardTitle>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSummary(null)}>Dismiss</Button>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 italic leading-relaxed">{summary}</p>
              </CardContent>
            </Card>
          )}

          <Card className="border-white/5">
            <CardHeader>
              <CardTitle>Voice of the People Feed</CardTitle>
              <CardDescription>Live feedback from citizens across the ward.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-white/10">
                    <TableHead className="w-[150px]">Voter</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Idea/Grievance</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ideas.map((idea) => (
                    <TableRow key={idea.id} className="border-white/10 hover:bg-white/5">
                      <TableCell>
                        <div className="font-bold">{idea.name}</div>
                        <div className="text-[10px] text-muted-foreground">ID: {idea.idNumber}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm font-semibold">{idea.village}</div>
                        <div className="text-xs text-muted-foreground">{idea.subLocation}</div>
                      </TableCell>
                      <TableCell className="max-w-[300px]">
                        <p className="text-sm italic text-slate-300 line-clamp-2">{idea.idea}</p>
                        {idea.category && <Badge variant="secondary" className="mt-2 bg-primary text-[10px]">{idea.category}</Badge>}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button size="icon" variant="outline" className="border-accent/40 text-accent hover:bg-accent hover:text-white" asChild>
                            <a href={`tel:${idea.phone}`} title="Call Voter"><Phone className="w-4 h-4" /></a>
                          </Button>
                          <Button size="icon" variant="outline" className="border-accent/40 text-accent hover:bg-accent hover:text-white" asChild>
                            <a href={`sms:${idea.phone}`} title="SMS Voter"><MessageSquare className="w-4 h-4" /></a>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
