import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for the Danika Plumbing & Electric website and its contact forms.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() { return <LegalPage kind="terms" />; }
