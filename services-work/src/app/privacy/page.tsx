import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Danika Plumbing & Electric uses the information you send through this website.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() { return <LegalPage kind="privacy" />; }
