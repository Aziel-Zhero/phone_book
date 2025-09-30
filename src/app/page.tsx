
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-10 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
           <Link href="/dashboard">
             <Image src="/logocoop.png" alt="Unimed Logo" width={150} height={40} />
           </Link>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Registrar</Link>
            </Button>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-4">
        <div className="relative h-[calc(100vh-6rem)] w-full overflow-hidden rounded-xl border-2 border-primary/10 shadow-lg flex items-center justify-center">
            <h2 className="text-2xl font-bold text-primary">Bem-vindo ao Unimed Contacts</h2>
        </div>
      </main>
    </div>
  );
}
