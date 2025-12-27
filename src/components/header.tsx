import { Group } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card shadow-sm">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">
          <Group className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight font-headline text-foreground">
          Entra DL Directory
        </h1>
      </div>
    </header>
  );
}
