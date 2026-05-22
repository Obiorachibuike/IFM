
import type { Metadata } from 'next';
import './globals.css';
import { WaitlistProvider } from '@/components/waitlist-context';
import { WaitlistModal } from '@/components/waitlist-modal';

export const metadata: Metadata = {
  title: 'Invincible FM | The Ultimate Football Management Experience',
  description: 'AI-powered club management, genesis progression, and a global football economy.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <WaitlistProvider>
          {children}
          <WaitlistModal />
        </WaitlistProvider>
      </body>
    </html>
  );
}
