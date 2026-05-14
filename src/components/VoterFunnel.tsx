
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { WARD_LOCATIONS } from '@/lib/types';
import { ChevronRight, CheckCircle2, Phone, User, Fingerprint } from 'lucide-react';
import { categorizeVoterIdea } from '@/ai/flows/categorize-voter-ideas';

export function VoterFunnel() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    idea: '',
    subLocation: '',
    village: '',
    name: '',
    phone: '',
    idNumber: ''
  });

  const villages = WARD_LOCATIONS.find(l => l.name === formData.subLocation)?.villages || [];

  const handleNext = () => setStep(step + 1);

  const handleSubmit = async () => {
    setLoading(true);
    // AI Categorization happen in background (usually on save to DB)
    try {
      // Logic for saving to Firebase would go here
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate save
      setStep(4); // Success
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <Card className="border-accent/20 bg-card/80 backdrop-blur-sm shadow-2xl">
          <CardHeader className="text-center pb-2">
            <CardTitle className="font-headline text-3xl text-white">
              {step === 1 && "What's your vision for Changara?"}
              {step === 2 && "Where are you located?"}
              {step === 3 && "Finalize Official Submission"}
              {step === 4 && "Submission Received!"}
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <p className="text-center text-muted-foreground mb-4">"If you were MCA for a day, what would you change in your village?"</p>
                <Textarea 
                  placeholder="Share your idea or grievance..." 
                  className="min-h-[150px] text-lg bg-background/50 border-white/10"
                  value={formData.idea}
                  onChange={(e) => setFormData({...formData, idea: e.target.value})}
                />
                <Button 
                  disabled={!formData.idea}
                  onClick={handleNext}
                  className="w-full h-14 text-lg bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Next Step <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <div className="space-y-4">
                  <label className="text-sm font-semibold uppercase tracking-wider text-accent/80">Sub-Location</label>
                  <Select onValueChange={(val) => setFormData({...formData, subLocation: val, village: ''})}>
                    <SelectTrigger className="h-12 bg-background/50">
                      <SelectValue placeholder="Select Sub-Location" />
                    </SelectTrigger>
                    <SelectContent>
                      {WARD_LOCATIONS.map(sl => <SelectItem key={sl.name} value={sl.name}>{sl.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-semibold uppercase tracking-wider text-accent/80">Village</label>
                  <Select 
                    disabled={!formData.subLocation}
                    onValueChange={(val) => setFormData({...formData, village: val})}
                  >
                    <SelectTrigger className="h-12 bg-background/50">
                      <SelectValue placeholder="Select Village" />
                    </SelectTrigger>
                    <SelectContent>
                      {villages.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  disabled={!formData.village}
                  onClick={handleNext}
                  className="w-full h-14 text-lg bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Continue <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                 <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  <Input 
                    placeholder="Full Name" 
                    className="pl-10 h-12 bg-background/50"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  <Input 
                    placeholder="Phone Number (e.g., 0712...)" 
                    className="pl-10 h-12 bg-background/50"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="relative">
                  <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  <Input 
                    placeholder="ID Number" 
                    className="pl-10 h-12 bg-background/50"
                    value={formData.idNumber}
                    onChange={(e) => setFormData({...formData, idNumber: e.target.value})}
                  />
                </div>

                <Button 
                  disabled={loading || !formData.name || !formData.phone || !formData.idNumber}
                  onClick={handleSubmit}
                  className="w-full h-14 text-lg bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {loading ? "Submitting..." : "Officially Submit to Mheshimiwa"}
                </Button>
              </div>
            )}

            {step === 4 && (
              <div className="py-12 text-center space-y-6 animate-in zoom-in-95 duration-500">
                <div className="flex justify-center">
                    <CheckCircle2 className="w-20 h-20 text-accent" />
                </div>
                <h3 className="text-2xl font-bold">Asante Sana, {formData.name.split(' ')[0]}!</h3>
                <p className="text-muted-foreground">Your voice has been recorded in the Changara Direct strategic database. Mheshimiwa will review your feedback shortly.</p>
                <Button 
                  variant="outline" 
                  onClick={() => { setStep(1); setFormData({idea: '', subLocation: '', village: '', name: '', phone: '', idNumber: ''}); }}
                  className="border-accent text-accent hover:bg-accent/10"
                >
                  Submit Another Idea
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
