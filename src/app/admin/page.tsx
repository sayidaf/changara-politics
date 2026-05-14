
"use client";

import { useState } from 'react';
import { useStrategicData } from '@/hooks/useStrategicData';
import { MOCK_VOTER_IDEAS } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Phone, 
  MessageSquare, 
  AlertTriangle, 
  ArrowLeft, 
  BrainCircuit, 
  BarChart3, 
  Users, 
  Upload, 
  Image as ImageIcon,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import Link from 'next/link';
import { summarizeVillageGrievances } from '@/ai/flows/summarize-village-grievances';
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig 
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";

const chartConfig = {
  infrastructure: { label: "Infrastructure", color: "hsl(var(--primary))" },
  education: { label: "Education", color: "hsl(var(--accent))" },
  healthcare: { label: "Healthcare", color: "#ef4444" },
  agriculture: { label: "Agriculture", color: "#22c55e" },
  security: { label: "Security", color: "#a855f7" },
  economy: { label: "Economy", color: "#f59e0b" },
  other: { label: "Other", color: "#64748b" },
} satisfies ChartConfig;

export default function AdminDashboard() {
  const [selectedVillage, setSelectedVillage] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [summarizing, setSummarizing] = useState(false);
  const [uploadedPhotos, setUploadedPhotos] = useState([
    { id: 1, name: 'Main Road Project.jpg', date: '2024-03-20', status: 'Active' },
    { id: 2, name: 'School Ground.png', date: '2024-03-18', status: 'Draft' }
  ]);
  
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
          <h1 className="text-3xl font-headline font-bold text-white flex items-center gap-3">
             Strategic Command Center
             <Badge variant="outline" className="border-accent text-accent animate-pulse font-bold">LIVE HUB</Badge>
          </h1>
          <p className="text-muted-foreground">Monitoring the pulse of Changara Ward development and engagement.</p>
        </div>
        <div className="flex gap-4">
          <Card className="bg-primary/10 border-primary/20 backdrop-blur-sm">
            <CardContent className="py-3 px-6 text-center">
              <p className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Village Reach</p>
              <p className="text-2xl font-bold text-primary">{Math.round((stats.villagesReached / stats.totalVillages) * 100)}%</p>
            </CardContent>
          </Card>
          <Card className="bg-accent/10 border-accent/20 backdrop-blur-sm">
            <CardContent className="py-3 px-6 text-center">
              <p className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Voter Volume</p>
              <p className="text-2xl font-bold text-accent">{stats.totalSubmissions}</p>
            </CardContent>
          </Card>
        </div>
      </header>

      <Tabs defaultValue="overview" className="max-w-7xl mx-auto space-y-8">
        <TabsList className="bg-card border border-white/5 p-1 h-12 w-full md:w-auto">
          <TabsTrigger value="overview" className="px-8 h-10 data-[state=active]:bg-primary">Command Overview</TabsTrigger>
          <TabsTrigger value="feed" className="px-8 h-10 data-[state=active]:bg-primary">Voice Feed</TabsTrigger>
          <TabsTrigger value="vision" className="px-8 h-10 data-[state=active]:bg-primary">Vision Manager</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Charts & Key Indicators */}
            <div className="lg:col-span-8 space-y-8">
               <Card className="border-white/5 bg-card shadow-xl overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 mb-6">
                  <div>
                    <CardTitle className="text-xl">Priority Categories</CardTitle>
                    <CardDescription>Distribution of voter ideas by development sector.</CardDescription>
                  </div>
                  <BarChart3 className="w-6 h-6 text-primary" />
                </CardHeader>
                <CardContent className="h-[350px]">
                  <ChartContainer config={chartConfig} className="h-full w-full">
                    <BarChart data={stats.chartData} layout="vertical" margin={{ left: 20 }}>
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="name" 
                        type="category" 
                        tickLine={false} 
                        axisLine={false} 
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                        {stats.chartData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <Card className="border-white/5 bg-card">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Users className="w-5 h-5 text-accent" />
                        Engagement Density
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {Object.entries(stats.subLocationStats).map(([name, count]) => (
                        <div key={name} className="flex flex-col gap-1">
                          <div className="flex justify-between text-sm">
                            <span className="font-bold">{name}</span>
                            <span className="text-muted-foreground">{count} visionaries</span>
                          </div>
                          <Progress value={(count / (stats.totalSubmissions || 1)) * 100} className="h-1 bg-secondary" />
                        </div>
                      ))}
                    </CardContent>
                 </Card>

                 <Card className="border-white/5 bg-card">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <AlertTriangle className="w-5 h-5 text-destructive" />
                        Strategic Cold Zones
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {stats.coldZones.slice(0, 5).map((zone) => (
                        <div key={zone.name} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                          <div className="flex flex-col">
                            <span className="font-bold text-sm">{zone.name}</span>
                            <span className="text-[10px] text-muted-foreground uppercase">Low Interaction Area</span>
                          </div>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-8 text-accent hover:bg-accent/10"
                            onClick={() => handleSummarize(zone.name)}
                          >
                            Analyze
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                 </Card>
              </div>
            </div>

            {/* AI Summary Sidebar */}
            <div className="lg:col-span-4 space-y-8">
               <Card className="border-accent/40 bg-accent/5 shadow-2xl overflow-hidden">
                <div className="h-2 bg-accent" />
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-accent">
                    <BrainCircuit className="w-5 h-5" />
                    Strategic Intelligence
                  </CardTitle>
                  <CardDescription>AI-generated insights from current feedback.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {summary ? (
                    <div className="space-y-4 animate-in fade-in zoom-in-95 duration-500">
                       <p className="text-sm leading-relaxed text-slate-200 bg-white/5 p-4 rounded-xl border border-white/10">
                         {summary}
                       </p>
                       <Button variant="outline" className="w-full border-accent text-accent" onClick={() => setSummary(null)}>
                         Reset Analysis
                       </Button>
                    </div>
                  ) : (
                    <div className="text-center py-12 space-y-4">
                       <BrainCircuit className="w-12 h-12 text-accent/40 mx-auto" />
                       <p className="text-sm text-muted-foreground italic">Select a "Cold Zone" village to generate a strategic summary of their grievances.</p>
                       {summarizing && <Progress value={undefined} className="h-1 bg-accent/20" />}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="border-white/5 bg-card">
                <CardHeader>
                   <CardTitle className="text-lg">Command Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                  <Button className="flex flex-col h-20 gap-2 bg-primary/20 border-primary/40 text-primary hover:bg-primary hover:text-white" variant="outline">
                    <ImageIcon className="w-5 h-5" />
                    <span className="text-xs">Post Update</span>
                  </Button>
                  <Button className="flex flex-col h-20 gap-2 bg-accent/20 border-accent/40 text-accent hover:bg-accent hover:text-white" variant="outline">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-xs">Broadcast SMS</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="feed">
           <Card className="border-white/5 bg-card">
            <CardHeader>
              <CardTitle>Voice of the People Feed</CardTitle>
              <CardDescription>Comprehensive log of all citizen contributions.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-white/10">
                    <TableHead className="w-[150px]">Citizen</TableHead>
                    <TableHead>Strategic Location</TableHead>
                    <TableHead>Proposal / Grievance</TableHead>
                    <TableHead className="text-right">Action Center</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ideas.map((idea) => (
                    <TableRow key={idea.id} className="border-white/10 hover:bg-white/5">
                      <TableCell>
                        <div className="font-bold">{idea.name}</div>
                        <div className="text-[10px] text-muted-foreground uppercase tracking-wider">ID: {idea.idNumber}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm font-semibold text-primary">{idea.village}</div>
                        <div className="text-xs text-muted-foreground">{idea.subLocation}</div>
                      </TableCell>
                      <TableCell className="max-w-[400px]">
                        <p className="text-sm leading-relaxed text-slate-300 italic">"{idea.idea}"</p>
                        {idea.category && (
                          <Badge variant="secondary" className="mt-2 bg-primary/20 text-primary border-primary/20 text-[10px]">
                            {idea.category}
                          </Badge>
                        )}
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
        </TabsContent>

        <TabsContent value="vision">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <Card className="lg:col-span-4 border-white/5 bg-card">
                <CardHeader>
                  <CardTitle>Upload Vision Photos</CardTitle>
                  <CardDescription>Media uploaded here will appear in the Manifesto Gallery on the main portal.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="border-2 border-dashed border-white/10 rounded-xl p-12 text-center space-y-4 hover:border-accent/50 transition-colors cursor-pointer group">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Upload className="w-8 h-8 text-accent" />
                    </div>
                    <div className="space-y-1">
                       <p className="font-bold">Drop files here</p>
                       <p className="text-xs text-muted-foreground">JPG, PNG or WEBP (Max 5MB)</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Associate with Pillar</label>
                      <select className="w-full bg-background border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent">
                        <option>Strategic Infrastructure</option>
                        <option>Empowered Education</option>
                        <option>Dignified Healthcare</option>
                        <option>Agricultural Wealth</option>
                      </select>
                    </div>
                    <Button className="w-full bg-accent text-accent-foreground font-bold h-12">
                       Simulate Upload to Main Site
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-8 border-white/5 bg-card">
                 <CardHeader>
                   <CardTitle>Managed Vision Media</CardTitle>
                   <CardDescription>Currently active photos on your public manifesto.</CardDescription>
                 </CardHeader>
                 <CardContent>
                    <div className="space-y-4">
                      {uploadedPhotos.map(photo => (
                        <div key={photo.id} className="flex items-center justify-between p-4 rounded-xl border border-white/5 hover:bg-white/5 transition-colors">
                          <div className="flex items-center gap-4">
                             <div className="w-16 h-12 bg-secondary rounded-lg overflow-hidden flex items-center justify-center">
                                <ImageIcon className="w-6 h-6 text-muted-foreground" />
                             </div>
                             <div>
                               <p className="font-bold text-sm">{photo.name}</p>
                               <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Uploaded: {photo.date}</p>
                             </div>
                          </div>
                          <div className="flex items-center gap-4">
                             <Badge className={photo.status === 'Active' ? 'bg-green-500/20 text-green-500 border-green-500/20' : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/20'}>
                                {photo.status}
                             </Badge>
                             <div className="flex gap-1">
                                <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                                   <Trash2 className="w-4 h-4" />
                                </Button>
                             </div>
                          </div>
                        </div>
                      ))}
                    </div>
                 </CardContent>
              </Card>
           </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
