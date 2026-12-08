import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'ENG Trainer — Modal Verbs', description: 'Build confidence with English modal verbs. 420 exercises, clear grammar guides, and practice that grows with you.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body>{children}</body></html>; }
