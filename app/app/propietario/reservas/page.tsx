'use client';

import { useState } from 'react';
import { ReservaCard } from '@/components/reserva-card';
import { Card } from '@/components/ui/card';
import { Calendar } from 'lucide-react';
import { reservasRecibidasMock, type Reserva } from '@/lib/data';
import { cn } from '@/lib/utils';

const tabs: { key: Reserva['estado'] | 'todas'; label: string }[] = [
  { key: 'todas', label: 'Todas' },
  { key: 'pendiente', label: 'Pendientes' },
  { key: 'activa', label: 'Activas' },
  { key: 'completada', label: 'Completadas' },
];

export default function ReservasPropietarioPage() {
  const [tab, setTab] = useState<Reserva['estado'] | 'todas'>('todas');
  const filtradas =
    tab === 'todas'
      ? reservasRecibidasMock
      : reservasRecibidasMock.filter((r) => r.estado === tab);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reservas recibidas</h1>
        <p className="text-sm text-muted-foreground">
          Gestiona las reservas que han hecho tus equipos.
        </p>
      </div>
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
              tab === t.key
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-muted-foreground hover:bg-muted',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {filtradas.length === 0 ? (
          <Card className="flex animate-fade-in flex-col items-center gap-2 py-12 text-center text-muted-foreground">
            <Calendar className="h-8 w-8" />
            <p className="font-medium text-foreground">Sin reservas aquí</p>
          </Card>
        ) : (
          filtradas.map((r) => <ReservaCard key={r.id} reserva={r} />)
        )}
      </div>
    </div>
  );
}
