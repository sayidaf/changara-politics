
export interface VoterIdea {
  id: string;
  idea: string;
  subLocation: string;
  village: string;
  name: string;
  phone: string;
  idNumber: string;
  category?: string;
  timestamp: number;
}

export interface SubLocation {
  name: string;
  villages: string[];
}

export const WARD_LOCATIONS: SubLocation[] = [
  {
    name: 'Changara',
    villages: ['Changara Village', 'Chepkube', 'Korinda', 'Kamolo', 'Amagoro']
  },
  {
    name: 'Moding',
    villages: ['Moding Central', 'Okuleu', 'Kochiolo', 'Mulembe', 'Tebakut']
  },
  {
    name: 'Kolanya',
    villages: ['Kolanya Center', 'Siteko', 'Malaba North', 'Osajai']
  },
  {
    name: 'Chelelemuk',
    villages: ['Chelelemuk North', 'Chelelemuk South', 'Apatit', 'Akites']
  }
];
