"use client";

import { useState } from 'react';
import { useStrategicData } from '@/hooks/useStrategicData';
import { MOCK_VOTER_IDEAS } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/ThemeToggle';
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
  Trash2,
  LayoutDashboard,
  LogOut,
  Settings,
  FileText,
  Search
} from 'lucide-react';
import Link from 'next/link';
import { summarizeVillageGrievances } from '@/ai/flows/summarize-village-grievances';
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig 
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, Cell } from "recharts";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider,
  SidebarTrigger
} from "@/components/ui/sidebar";

const chartConfig = {
  infrastructure: { label: "Infrastructure", color: "hsl(var(--primary))" },
  education: { label: "Education", color: "hsl(var(--accent))" },
  healthcare: { label: "Healthcare", color: "#334155" },
  agriculture: { label: "Agriculture", color: "#475569" },
  security: { label: "Security", color: "#64748b" },
  economy: { label: "Economy", color: "#94a3b8" },
  other: { label: "Other", color: "#cbd5e1" },
} satisfies ChartConfig;

type AdminView = 'overview' | 'feed' | 'vision' | 'settings';

export default function AdminDashboard() {
  const [activeView, setActiveView] = useState<AdminView>('overview');
  const [selectedVillage, setSelectedVillage] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [summarizing, setSummarizing] = useState(false);
  const [uploadedPhotos, setUploadedPhotos] = useState([
    { id: 1, name: 'Main Road Project.jpg', date: '2024-03-20', status: 'Active', pillar: 'Infrastructure' },
    { id: 2, name: 'School Ground.png', date: '2024-03-18', status: 'Draft', pillar: 'Education' }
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
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        {/* Sidebar Navigation */}
        <Sidebar className="border-r border-border bg-card">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-headline font-bold text-xs tracking-tight uppercase">Strategic HQ</h2>
                <p className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">Changara Ward</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Intelligence Hub</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeView === 'overview'} 
                      onClick={() => setActiveView('overview')}
                      tooltip="Command Overview"
                    >
                      <BarChart3 />
                      <span className="font-semibold uppercase text-[11px] tracking-wider">Command Overview</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeView === 'feed'} 
                      onClick={() => setActiveView('feed')}
                      tooltip="Voice Feed"
                    >
                      <MessageSquare />
                      <span className="font-semibold uppercase text-[11px] tracking-wider">Voice Feed</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeView === 'vision'} 
                      onClick={() => setActiveView('vision')}
                      tooltip="Vision Manager"
                    >
                      <ImageIcon />
                      <span className="font-semibold uppercase text-[11px] tracking-wider">Vision Manager</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">System</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => setActiveView('settings')} isActive={activeView === 'settings'}>
                      <Settings />
                      <span className="font-semibold uppercase text-[11px] tracking-wider">Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link href="/">
                        <ArrowLeft />
                        <span className="font-semibold uppercase text-[11px] tracking-wider">Public Portal</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-4 border-t border-border/50">
            <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 font-black text-[10px] uppercase tracking-widest" asChild>
              <Link href="/">
                <LogOut className="mr-2 w-4 h-4" />
                Sign Out
              </Link>
            </Button>
          </SidebarFooter>
        </Sidebar>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          <header className="h-16 border-b border-border/50 bg-card/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-4 w-px bg-border mx-2" />
              <h1 className="text-xs font-headline font-black uppercase tracking-widest text-primary">
                {activeView === 'overview' && 'Strategic Intelligence'}
                {activeView === 'feed' && 'Voter Voice Log'}
                {activeView === 'vision' && 'Media Asset Center'}
                {activeView === 'settings' && 'System Configuration'}
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-6 mr-4">
                <div className="text-right">
                  <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Volume</p>
                  <p className="text-sm font-bold text-primary">{stats.totalSubmissions}</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Reach</p>
                  <p className="text-sm font-bold text-accent">{Math.round((stats.villagesReached / stats.totalVillages) * 100)}%</p>
                </div>
              </div>
              <ThemeToggle />
            </div>
          </header>

          <div className="p-6 md:p-10 max-w-7xl mx-auto w-full animate-in fade-in duration-700">
            {activeView === 'overview' && (
              <div className="space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  <div className="lg:col-span-8 space-y-10">
                    <Card className="border-border bg-card shadow-sm overflow-hidden">
                      <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-muted/20">
                        <div>
                          <CardTitle className="text-base font-headline uppercase tracking-tight">Sector Priorities</CardTitle>
                          <CardDescription className="text-xs">Analysis of voter needs by development category.</CardDescription>
                        </div>
                        <BarChart3 className="w-5 h-5 text-primary/60" />
                      </CardHeader>
                      <CardContent className="h-[380px] pt-8">
                        <ChartContainer config={chartConfig} className="h-full w-full">
                          <BarChart data={stats.chartData} layout="vertical" margin={{ left: 20 }}>
                            <XAxis type="number" hide />
                            <YAxis 
                              dataKey="name" 
                              type="category" 
                              tickLine={false} 
                              axisLine={false} 
                              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 700 }}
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

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <Card className="border-border bg-card">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2 text-sm font-headline uppercase tracking-wider">
                            <Users className="w-4 h-4 text-accent" />
                            Engagement Density
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          {Object.entries(stats.subLocationStats).map(([name, count]) => (
                            <div key={name} className="flex flex-col gap-2">
                              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                <span>{name}</span>
                                <span className="text-muted-foreground">{count} submissions</span>
                              </div>
                              <Progress value={(count / (stats.totalSubmissions || 1)) * 100} className="h-2 bg-secondary" />
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      <Card className="border-border bg-card">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2 text-sm font-headline uppercase tracking-wider">
                            <AlertTriangle className="w-4 h-4 text-destructive/70" />
                            Strategic Priority Zones
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {stats.coldZones.slice(0, 5).map((zone) => (
                            <div key={zone.name} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
                              <div className="flex flex-col">
                                <span className="font-bold text-sm tracking-tight">{zone.name}</span>
                                <span className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">Target for Interaction</span>
                              </div>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="h-8 text-[10px] font-black uppercase tracking-widest border-primary/20 text-primary hover:bg-primary hover:text-white"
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

                  <div className="lg:col-span-4 space-y-10">
                    <Card className="border-primary/20 bg-primary/5 shadow-md overflow-hidden ring-1 ring-primary/10">
                      <CardHeader className="bg-primary/10 border-b border-primary/20">
                        <CardTitle className="flex items-center gap-2 text-primary text-base font-headline uppercase tracking-widest">
                          <BrainCircuit className="w-5 h-5" />
                          AI Intelligence
                        </CardTitle>
                        <CardDescription className="text-primary/60 text-xs font-bold uppercase tracking-tight">Automated Strategic Insights</CardDescription>
                      </CardHeader>
                      <CardContent className="pt-8">
                        {summary ? (
                          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
                            <div className="text-sm leading-relaxed text-foreground bg-background p-6 rounded-2xl border border-border shadow-inner font-medium">
                              {summary}
                            </div>
                            <Button variant="ghost" className="w-full text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary" onClick={() => setSummary(null)}>
                              Reset Analysis
                            </Button>
                          </div>
                        ) : (
                          <div className="text-center py-16 space-y-6">
                            <BrainCircuit className="w-12 h-12 text-primary/20 mx-auto" />
                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest px-8 leading-loose">Select a priority zone to initiate strategic intelligence profiling.</p>
                            {summarizing && <Progress value={undefined} className="h-1.5 bg-primary/20" />}
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card className="border-border bg-card overflow-hidden">
                      <CardHeader className="bg-muted/30 border-b border-border/50">
                        <CardTitle className="text-sm font-headline uppercase tracking-widest">Quick Deployment</CardTitle>
                      </CardHeader>
                      <CardContent className="grid grid-cols-2 gap-4 p-6">
                        <Button className="flex flex-col h-28 gap-3 bg-background border-border text-primary hover:bg-primary hover:text-white transition-all rounded-xl" variant="outline">
                          <ImageIcon className="w-6 h-6" />
                          <span className="text-[9px] font-black uppercase tracking-[0.2em]">Post Vision</span>
                        </Button>
                        <Button className="flex flex-col h-28 gap-3 bg-background border-border text-accent hover:bg-accent hover:text-accent-foreground transition-all rounded-xl" variant="outline">
                          <MessageSquare className="w-6 h-6" />
                          <span className="text-[9px] font-black uppercase tracking-[0.2em]">SMS Blast</span>
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            )}

            {/* Other views (feed, vision, settings) follow the same professional pattern... */}
            {activeView === 'feed' && (
              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="bg-muted/30 border-b border-border/50">
                  <CardTitle className="font-headline uppercase text-base tracking-widest">Voice of Changara Feed</CardTitle>
                  <CardDescription className="text-xs">Direct citizen input logged via the strategic funnel.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent border-border">
                        <TableHead className="w-[180px] text-[10px] font-black uppercase tracking-widest">Citizen</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest">Location</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest">Vision / Challenge</TableHead>
                        <TableHead className="text-right text-[10px] font-black uppercase tracking-widest">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ideas.map((idea) => (
                        <TableRow key={idea.id} className="border-border hover:bg-muted/20">
                          <TableCell>
                            <div className="font-bold text-sm tracking-tight">{idea.name}</div>
                            <div className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">ID: {idea.idNumber}</div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm font-bold text-primary">{idea.village}</div>
                            <div className="text-[9px] text-muted-foreground font-black uppercase tracking-tighter">{idea.subLocation}</div>
                          </TableCell>
                          <TableCell className="max-w-[400px]">
                            <p className="text-sm leading-relaxed text-foreground/80 font-medium">"{idea.idea}"</p>
                            {idea.category && (
                              <Badge variant="outline" className="mt-3 bg-primary/5 text-primary border-primary/20 text-[8px] font-black tracking-[0.2em] uppercase rounded-sm">
                                {idea.category}
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-3">
                              <Button size="icon" variant="outline" className="h-8 w-8 rounded-full border-primary/20 text-primary hover:bg-primary hover:text-white" asChild title="Call">
                                <a href={`tel:${idea.phone}`}><Phone className="w-3.5 h-3.5" /></a>
                              </Button>
                              <Button size="icon" variant="outline" className="h-8 w-8 rounded-full border-accent/20 text-accent hover:bg-accent hover:text-accent-foreground" asChild title="Message">
                                <a href={`sms:${idea.phone}`}><MessageSquare className="w-3.5 h-3.5" /></a>
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}

            {/* Vision Manager View */}
            {activeView === 'vision' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in slide-in-from-bottom-4 duration-500">
                <Card className="lg:col-span-4 border-border bg-card h-fit shadow-sm">
                  <CardHeader className="bg-muted/30 border-b border-border/50">
                    <CardTitle className="font-headline text-sm uppercase tracking-widest">Upload Vision Asset</CardTitle>
                    <CardDescription className="text-xs">Media will be broadcasted to the Public Manifesto gallery.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8 pt-8">
                    <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center space-y-4 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-sm">
                        <Upload className="w-7 h-7 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <p className="font-black text-[11px] uppercase tracking-widest">Select Vision Media</p>
                        <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">JPG or PNG • MAX 5MB</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <label className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground">Strategic Pillar</label>
                        <select className="w-full bg-background border border-border rounded-xl p-3.5 text-xs font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-primary/10">
                          <option>Strategic Infrastructure</option>
                          <option>Empowered Education</option>
                          <option>Dignified Healthcare</option>
                          <option>Agricultural Wealth</option>
                        </select>
                      </div>
                      <Button className="w-full bg-primary text-primary-foreground font-black text-[10px] tracking-[0.2em] uppercase h-14 rounded-xl shadow-lg shadow-primary/20">
                        Deploy Asset to Portal
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-8 border-border bg-card shadow-sm">
                  <CardHeader className="bg-muted/30 border-b border-border/50">
                    <CardTitle className="font-headline text-sm uppercase tracking-widest">Live Vision Assets</CardTitle>
                    <CardDescription className="text-xs">Managed media currently appearing on your public platform.</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {uploadedPhotos.map(photo => (
                        <div key={photo.id} className="flex flex-col p-5 rounded-2xl border border-border hover:shadow-lg transition-all bg-muted/10 gap-5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-14 h-14 bg-background rounded-xl flex items-center justify-center border border-border shadow-sm">
                                <ImageIcon className="w-6 h-6 text-primary/40" />
                              </div>
                              <div>
                                <p className="font-black text-xs uppercase tracking-tight truncate max-w-[150px]">{photo.name}</p>
                                <Badge variant="outline" className="mt-1 text-[8px] uppercase font-black tracking-widest text-primary border-primary/10 bg-primary/5">
                                  {photo.pillar}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <Badge className={photo.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-200 text-[8px] uppercase font-black' : 'bg-amber-500/10 text-amber-600 border-amber-200 text-[8px] uppercase font-black'}>
                                {photo.status}
                              </Badge>
                              <span className="text-[9px] text-muted-foreground font-bold">{photo.date}</span>
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <Button size="sm" variant="outline" className="flex-1 h-9 text-[9px] font-black uppercase tracking-widest border-border">
                              Edit Asset
                            </Button>
                            <Button size="icon" variant="ghost" className="h-9 w-9 text-destructive hover:bg-destructive/10 rounded-lg">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}