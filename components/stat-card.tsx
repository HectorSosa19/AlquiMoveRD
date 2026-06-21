import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  titulo: string;
  valor: string;
  icon: React.ComponentType<{ className?: string }>;
  cambio?: number;
  subtitulo?: string;
  accent?: 'primary' | 'accent' | 'success' | 'warning';
}

const accentMap = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
};

export function StatCard({
  titulo,
  valor,
  icon: Icon,
  cambio,
  subtitulo,
  accent = 'primary',
}: StatCardProps) {
  return (
    <Card className="relative animate-fade-up overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{titulo}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight">{valor}</p>
          {subtitulo && (
            <p className="mt-0.5 text-xs text-muted-foreground">{subtitulo}</p>
          )}
        </div>
        <div
          className={cn(
            'grid h-11 w-11 shrink-0 place-items-center rounded-xl',
            accentMap[accent],
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {typeof cambio === 'number' && (
        <div className="mt-3 flex items-center gap-1 text-xs">
          {cambio >= 0 ? (
            <TrendingUp className="h-3.5 w-3.5 text-success" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-destructive" />
          )}
          <span
            className={cn(
              'font-semibold',
              cambio >= 0 ? 'text-success' : 'text-destructive',
            )}
          >
            {cambio >= 0 ? '+' : ''}
            {cambio}%
          </span>
          <span className="text-muted-foreground">vs mes anterior</span>
        </div>
      )}
    </Card>
  );
}
