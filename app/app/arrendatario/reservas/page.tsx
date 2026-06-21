'use client';

import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { ReservaCard } from '@/components/reserva-card';
import { Card } from '@/components/ui/card';
import { Reserva, reservasMock } from '@/lib/data';
import { cn } from '@/lib/utils';

const tabs: { key: Reserva['estado'] | 'todas'; label: string }[] = [
  { key: 'todas', label: 'Todas' },
  { key: 'activa', label: 'Activas' },
  { key: 'pendiente', label: 'Pendientes' },
  { key: 'completada', label: 'Completadas' },
  { key: 'cancelada', label: 'Canceladas' },
];

export default function MisReservasPage() {
  const [tab, setTab] = useState<Reserva['estado'] | 'todas'>('todas');
  const filtradas =
    tab === 'todas' ? reservasMock : reservasMock.filter((r) => r.estado === tab);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mis reservas</h1>
        <p className="text-sm text-muted-foreground">
          Gestiona todas tus reservas en un solo lugar.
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
            <p className="text-sm">Cambia de pestaña o reserva un equipo.</p>
          </Card>
        ) : (
          filtradas.map((r) => <ReservaCard key={r.id} reserva={r} />)
        )}
      </div>
    </div>
  );
}
