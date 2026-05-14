
import { VoterIdea } from './types';

export const MOCK_VOTER_IDEAS: VoterIdea[] = [
  {
    id: '1',
    idea: 'We need better drainage in the market area to prevent flooding during rains.',
    subLocation: 'Changara',
    village: 'Changara Village',
    name: 'John Doe',
    phone: '0712345678',
    idNumber: '12345678',
    category: 'Infrastructure',
    timestamp: Date.now() - 86400000
  },
  {
    id: '2',
    idea: 'Improve staffing at the local health clinic. We often wait for hours.',
    subLocation: 'Moding',
    village: 'Moding Central',
    name: 'Jane Smith',
    phone: '0723456789',
    idNumber: '87654321',
    category: 'Healthcare',
    timestamp: Date.now() - 172800000
  },
  {
    id: '3',
    idea: 'Support for local farmers with fertilizer subsidies.',
    subLocation: 'Kolanya',
    village: 'Siteko',
    name: 'Samuel Okello',
    phone: '0734567890',
    idNumber: '11223344',
    category: 'Agriculture',
    timestamp: Date.now() - 43200000
  }
];
