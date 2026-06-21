'use client';

import Link from 'next/link';
import { MapPin, Calendar, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Reserva, Equipo } from '@/lib/data';
import { equipos } from '@/lib/data';
import { precioRD } from '@/lib/format';

const estadoVariant: Record<Reserva['estado'], NonNullable<BadgeProps['variant']>> = {
  activa: 'success',
  completada: 'secondary',
  pendiente: 'warning',
  cancelada: 'destructive',
};

const estadoLabel: Record<Reserva['estado'], string> = {
  activa: 'Activa',
  completada: 'Completada',
  pendiente: 'Pendiente',
  cancelada: 'Cancelada',
};

function equipoDe(id: string): Equipo | undefined {
  return equipos.find((e) => e.id === id);
}

export function ReservaCard({ reserva }: { reserva: Reserva }) {
  const eq = equipoDe(reserva.equipoId);
  return (
    <Card className="animate-fade-up overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex flex-col sm:flex-row">
        <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-muted sm:w-32 sm:aspect-auto">
          {eq && (
            <img
              src={eq.imagenes[0]}
              alt={eq.nombre}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-semibold">{eq?.nombre ?? 'Equipo'}</p>
              <p className="text-xs text-muted-foreground">
                {reserva.id.toUpperCase()}
              </p>
            </div>
            <Badge variant={estadoVariant[reserva.estado]}>
              {estadoLabel[reserva.estado]}
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground sm:grid-cols-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {reserva.fechaInicio}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {reserva.dias}d
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {reserva.ubicacion}
            </span>
          </div>
          <div className="mt-auto flex items-center justify-between pt-2">
            <p className="font-bold text-primary">
              {precioRD(reserva.total)}
            </p>
            <Button asChild size="sm" variant="outline">
              <Link href={`/equipo/${reserva.equipoId}`}>Ver equipo</Link>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
