import ContactGraph from '@/components/contact-graph';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-10 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-2xl font-bold font-headline text-primary">
            Unimed Contacts
          </h1>
          <nav>
            <Button variant="ghost" asChild>
              <Link href="/">Sair</Link>
            </Button>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-4">
        <div className="relative h-[calc(100vh-6rem)] w-full overflow-hidden rounded-xl border-2 border-primary/10 shadow-lg">
          <ContactGraph />
        </div>
      </main>
    </div>
  );
}
