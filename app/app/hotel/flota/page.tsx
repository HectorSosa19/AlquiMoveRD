'use client';

import { Bike, Plus } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { equipos } from '@/lib/data';
import { precioRD } from '@/lib/format';
import Link from 'next/link';

export default function FlotaPage() {
  const flota = equipos.filter((e) => e.propietario.empresa === 'Hotel Caribe Sol');

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gestión de flota</h1>
          <p className="text-sm text-muted-foreground">{flota.length} equipos activos</p>
        </div>
        <Button asChild className="rounded-xl">
          <Link href="/app/hotel/flota">
            <Plus className="h-4 w-4" /> Agregar a flota
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {flota.map((e, i) => (
          <Card
            key={e.id}
            className="group animate-fade-up overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={e.imagenes[0]}
                alt={e.nombre}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <Badge
                className={`absolute right-3 top-3 ${
                  e.disponible ? 'bg-success/90 text-success-foreground' : 'bg-destructive/90 text-destructive-foreground'
                }`}
              >
                {e.disponible ? 'Disponible' : 'En uso'}
              </Badge>
            </div>
            <div className="p-4">
              <p className="font-semibold leading-tight">{e.nombre}</p>
              <p className="text-xs text-muted-foreground">{e.ubicacion}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm font-bold text-primary">{precioRD(e.precioPorDia)}/día</span>
                {e.tarifasCorporativas && (
                  <Badge variant="secondary" className="text-xs">
                    B2B {precioRD(e.tarifasCorporativas)}
                  </Badge>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
