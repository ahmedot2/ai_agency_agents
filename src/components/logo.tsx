import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import GradientText from './gradient-text';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold text-foreground", className)}>
      <BrainCircuit className="h-8 w-8 text-primary" />
      <span className='font-headline'>
        <GradientText
            colors={['#29ABE2', '#FF9933', '#29ABE2']}
            animationSpeed={10}
        >
            AAA
        </GradientText>
      </span>
    </Link>
  );
}
