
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
  healthcare: { label: "Healthcare", color: "#ef4444" },
  agriculture: { label: "Agriculture", color: "#22c55e" },
  security: { label: "Security", color: "#a855f7" },
  economy: { label: "Economy", color: "#f59e0b" },
  other: { label: "Other", color: "#64748b" },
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
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-headline font-extrabold text-sm tracking-tight">STRATEGIC HQ</h2>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Changara Ward</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">Core Operations</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeView === 'overview'} 
                      onClick={() => setActiveView('overview')}
                      tooltip="Command Overview"
                    >
                      <BarChart3 />
                      <span className="font-medium">Command Overview</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeView === 'feed'} 
                      onClick={() => setActiveView('feed')}
                      tooltip="Voice Feed"
                    >
                      <MessageSquare />
                      <span className="font-medium">Voice Feed</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeView === 'vision'} 
                      onClick={() => setActiveView('vision')}
                      tooltip="Vision Manager"
                    >
                      <ImageIcon />
                      <span className="font-medium">Vision Manager</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">Resources</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => setActiveView('settings')} isActive={activeView === 'settings'}>
                      <Settings />
                      <span className="font-medium">HQ Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link href="/">
                        <ArrowLeft />
                        <span className="font-medium">Public Portal</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-4 border-t border-border/50">
            <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 font-bold" asChild>
              <Link href="/">
                <LogOut className="mr-2 w-4 h-4" />
                Sign Out
              </Link>
            </Button>
          </SidebarFooter>
        </Sidebar>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col">
          <header className="h-16 border-b border-border/50 bg-card/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-4 w-px bg-border mx-2" />
              <h1 className="text-sm font-headline font-bold uppercase tracking-widest text-foreground">
                {activeView === 'overview' && 'Strategic Intelligence'}
                {activeView === 'feed' && 'Voter Voice Log'}
                {activeView === 'vision' && 'Media Asset Center'}
                {activeView === 'settings' && 'System Configuration'}
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4 mr-4">
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Volume</p>
                  <p className="text-sm font-bold text-primary">{stats.totalSubmissions}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Reach</p>
                  <p className="text-sm font-bold text-accent">{Math.round((stats.villagesReached / stats.totalVillages) * 100)}%</p>
                </div>
              </div>
              <ThemeToggle />
            </div>
          </header>

          <div className="p-6 md:p-8 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
            {activeView === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8 space-y-8">
                    <Card className="border-border bg-card shadow-sm overflow-hidden">
                      <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 mb-6 bg-muted/30">
                        <div>
                          <CardTitle className="text-lg font-headline">Sector Priorities</CardTitle>
                          <CardDescription>Analysis of voter needs by development category.</CardDescription>
                        </div>
                        <BarChart3 className="w-5 h-5 text-primary" />
                      </CardHeader>
                      <CardContent className="h-[350px] pt-4">
                        <ChartContainer config={chartConfig} className="h-full w-full">
                          <BarChart data={stats.chartData} layout="vertical" margin={{ left: 20 }}>
                            <XAxis type="number" hide />
                            <YAxis 
                              dataKey="name" 
                              type="category" 
                              tickLine={false} 
                              axisLine={false} 
                              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11, fontWeight: 600 }}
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
                      <Card className="border-border bg-card">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2 text-md font-headline">
                            <Users className="w-4 h-4 text-accent" />
                            Engagement Density
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-5">
                          {Object.entries(stats.subLocationStats).map(([name, count]) => (
                            <div key={name} className="flex flex-col gap-2">
                              <div className="flex justify-between text-xs font-bold">
                                <span>{name}</span>
                                <span className="text-muted-foreground">{count} submissions</span>
                              </div>
                              <Progress value={(count / (stats.totalSubmissions || 1)) * 100} className="h-1.5 bg-secondary" />
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      <Card className="border-border bg-card">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2 text-md font-headline">
                            <AlertTriangle className="w-4 h-4 text-destructive" />
                            Strategic "Cold Zones"
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {stats.coldZones.slice(0, 5).map((zone) => (
                            <div key={zone.name} className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border/50">
                              <div className="flex flex-col">
                                <span className="font-bold text-sm">{zone.name}</span>
                                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Low Interaction Area</span>
                              </div>
                              <Button 
                                size="sm" 
                                variant="secondary" 
                                className="h-8 text-xs font-bold"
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

                  <div className="lg:col-span-4 space-y-8">
                    <Card className="border-accent/40 bg-accent/5 shadow-md overflow-hidden ring-1 ring-accent/20">
                      <CardHeader className="bg-accent/10 border-b border-accent/20">
                        <CardTitle className="flex items-center gap-2 text-accent text-lg font-headline">
                          <BrainCircuit className="w-5 h-5" />
                          AI Intelligence
                        </CardTitle>
                        <CardDescription className="text-accent/70 font-medium">Automated strategic insights.</CardDescription>
                      </CardHeader>
                      <CardContent className="pt-6">
                        {summary ? (
                          <div className="space-y-4 animate-in fade-in zoom-in-95 duration-500">
                            <p className="text-sm leading-relaxed text-foreground bg-background p-5 rounded-2xl border border-border shadow-inner">
                              {summary}
                            </p>
                            <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent/10" onClick={() => setSummary(null)}>
                              Clear Current Analysis
                            </Button>
                          </div>
                        ) : (
                          <div className="text-center py-12 space-y-4">
                            <BrainCircuit className="w-10 h-10 text-accent/40 mx-auto" />
                            <p className="text-sm text-muted-foreground italic px-4">Select a village from the "Cold Zones" to generate a summary of their grievances.</p>
                            {summarizing && <Progress value={undefined} className="h-1 bg-accent/20" />}
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card className="border-border bg-card">
                      <CardHeader>
                        <CardTitle className="text-md font-headline">Quick Broadcaster</CardTitle>
                      </CardHeader>
                      <CardContent className="grid grid-cols-2 gap-4">
                        <Button className="flex flex-col h-24 gap-2 bg-primary/5 border-primary/20 text-primary hover:bg-primary hover:text-white transition-all" variant="outline">
                          <ImageIcon className="w-5 h-5" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Post Vision</span>
                        </Button>
                        <Button className="flex flex-col h-24 gap-2 bg-accent/5 border-accent/20 text-accent hover:bg-accent hover:text-accent-foreground transition-all" variant="outline">
                          <MessageSquare className="w-5 h-5" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">SMS Blast</span>
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            )}

            {activeView === 'feed' && (
              <Card className="border-border bg-card">
                <CardHeader className="bg-muted/30 border-b border-border/50">
                  <CardTitle className="font-headline">Voice of Changara Feed</CardTitle>
                  <CardDescription>Live log of citizen visions and challenges.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent border-border">
                        <TableHead className="w-[180px]">Citizen</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Vision / Challenge</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ideas.map((idea) => (
                        <TableRow key={idea.id} className="border-border hover:bg-muted/30">
                          <TableCell>
                            <div className="font-bold text-sm">{idea.name}</div>
                            <div className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">Voter ID: {idea.idNumber}</div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm font-bold text-primary">{idea.village}</div>
                            <div className="text-[10px] text-muted-foreground">{idea.subLocation}</div>
                          </TableCell>
                          <TableCell className="max-w-[400px]">
                            <p className="text-sm leading-relaxed text-foreground/80 italic">"{idea.idea}"</p>
                            {idea.category && (
                              <Badge variant="secondary" className="mt-2 bg-primary/10 text-primary border-primary/20 text-[9px] font-black tracking-widest uppercase">
                                {idea.category}
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button size="icon" variant="outline" className="h-8 w-8 rounded-full border-accent/30 text-accent hover:bg-accent hover:text-accent-foreground" asChild title="Call">
                                <a href={`tel:${idea.phone}`}><Phone className="w-3.5 h-3.5" /></a>
                              </Button>
                              <Button size="icon" variant="outline" className="h-8 w-8 rounded-full border-primary/30 text-primary hover:bg-primary hover:text-white" asChild title="Message">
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

            {activeView === 'vision' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-bottom-4 duration-500">
                <Card className="lg:col-span-4 border-border bg-card h-fit">
                  <CardHeader className="bg-muted/30 border-b border-border/50">
                    <CardTitle className="font-headline text-lg">Upload Strategic Vision</CardTitle>
                    <CardDescription>Media will be broadcasted to the Public Manifesto gallery.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-6">
                    <div className="border-2 border-dashed border-border rounded-2xl p-10 text-center space-y-4 hover:border-accent hover:bg-accent/5 transition-all cursor-pointer group">
                      <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-sm">
                        <Upload className="w-6 h-6 text-accent" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-bold text-sm">Select Vision Media</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">JPG or PNG • MAX 5MB</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Strategic Pillar</label>
                        <select className="w-full bg-background border border-border rounded-xl p-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent/20">
                          <option>Strategic Infrastructure</option>
                          <option>Empowered Education</option>
                          <option>Dignified Healthcare</option>
                          <option>Agricultural Wealth</option>
                        </select>
                      </div>
                      <Button className="w-full bg-accent text-accent-foreground font-black text-xs tracking-widest uppercase h-12 rounded-xl shadow-lg shadow-accent/20">
                        Deploy Asset
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-8 border-border bg-card">
                  <CardHeader className="bg-muted/30 border-b border-border/50">
                    <CardTitle className="font-headline text-lg">Live Vision Assets</CardTitle>
                    <CardDescription>Managed media currently appearing on your public platform.</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {uploadedPhotos.map(photo => (
                        <div key={photo.id} className="flex flex-col p-4 rounded-2xl border border-border hover:shadow-md transition-all bg-muted/20 gap-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                                <ImageIcon className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-bold text-sm truncate max-w-[150px]">{photo.name}</p>
                                <Badge variant="outline" className="text-[9px] uppercase font-bold text-primary border-primary/20 bg-primary/5">
                                  {photo.pillar}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                              <Badge className={photo.status === 'Active' ? 'bg-green-500/10 text-green-600 border-green-200' : 'bg-yellow-500/10 text-yellow-600 border-yellow-200'}>
                                {photo.status}
                              </Badge>
                              <span className="text-[9px] text-muted-foreground font-bold">{photo.date}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="flex-1 h-8 text-[10px] font-bold uppercase tracking-wider">
                              Edit Pillar
                            </Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/10 rounded-lg">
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

            {activeView === 'settings' && (
              <div className="max-w-2xl">
                <Card className="border-border bg-card">
                  <CardHeader>
                    <CardTitle className="font-headline">HQ Configuration</CardTitle>
                    <CardDescription>Manage your strategic command center settings.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-border rounded-xl">
                        <div>
                          <p className="font-bold text-sm">Automated AI Summaries</p>
                          <p className="text-xs text-muted-foreground">Enable real-time summarization of new submissions.</p>
                        </div>
                        <Progress value={100} className="w-12 h-2" />
                      </div>
                      <div className="flex items-center justify-between p-4 border border-border rounded-xl">
                        <div>
                          <p className="font-bold text-sm">SMS Broadcast API</p>
                          <p className="text-xs text-muted-foreground">Connected to primary gateway for mass communication.</p>
                        </div>
                        <Badge variant="outline" className="text-green-500 border-green-500/20 bg-green-500/5 uppercase text-[9px]">Active</Badge>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full h-12 font-bold uppercase text-[10px] tracking-widest">Save Config</Button>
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
