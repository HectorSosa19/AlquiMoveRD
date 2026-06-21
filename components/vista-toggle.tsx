'use client';

import { Map, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function VistaToggle({
  vista,
  onChange,
}: {
  vista: 'lista' | 'mapa';
  onChange: (v: 'lista' | 'mapa') => void;
}) {
  return (
    <div className="inline-flex rounded-xl border border-border bg-card p-1">
      <Button
        size="sm"
        variant="ghost"
        onClick={() => onChange('lista')}
        className={cn(
          'gap-1.5 rounded-lg transition-all duration-200',
          vista === 'lista' && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
        )}
      >
        <List className="h-4 w-4" /> Lista
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => onChange('mapa')}
        className={cn(
          'gap-1.5 rounded-lg transition-all duration-200',
          vista === 'mapa' && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
        )}
      >
        <Map className="h-4 w-4" /> Mapa
      </Button>
    </div>
  );
}
