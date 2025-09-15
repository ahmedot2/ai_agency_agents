import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold text-foreground", className)}>
      <BrainCircuit className="h-8 w-8 text-primary" />
      <span className='font-headline'>AAA</span>
    </Link>
  );
}
