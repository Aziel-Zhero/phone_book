import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ClientThemeProvider } from '@/contexts/ClientThemeProvider';

export const metadata: Metadata = {
  title: 'Unimed Contacts',
  description: 'A contact network visualization app with a Unimed-inspired theme.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ClientThemeProvider>
          {children}
        </ClientThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
