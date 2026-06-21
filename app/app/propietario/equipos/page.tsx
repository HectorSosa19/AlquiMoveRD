'use client';

import { useState } from 'react';
import { Bike, Plus, Star, Search } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { equipos } from '@/lib/data';
import { precioRD } from '@/lib/format';
import Link from 'next/link';

export default function MisEquiposPage() {
  const [q, setQ] = useState('');
  const misEquipos = equipos.filter((e) => e.propietario.nombre === 'José Martínez');
  const filtrados = q
    ? misEquipos.filter((e) => e.nombre.toLowerCase().includes(q.toLowerCase()))
    : misEquipos;

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mis equipos</h1>
          <p className="text-sm text-muted-foreground">
            {misEquipos.length} equipos publicados
          </p>
        </div>
        <Button asChild className="rounded-xl">
          <Link href="/app/propietario/nuevo">
            <Plus className="h-4 w-4" /> Agregar equipo
          </Link>
        </Button>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar equipo..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="pl-9"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtrados.map((e, i) => (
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
                {e.disponible ? 'Disponible' : 'Ocupado'}
              </Badge>
            </div>
            <div className="p-4">
              <Link
                href={`/equipo/${e.id}`}
                className="font-semibold leading-tight hover:underline"
              >
                {e.nombre}
              </Link>
              <div className="mt-1 flex items-center justify-between text-sm text-muted-foreground">
                <span>{precioRD(e.precioPorDia)}/día</span>
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                  {e.rating}
                </span>
              </div>
              <div className="mt-3 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 rounded-lg">
                  Editar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-lg text-destructive hover:bg-destructive/10"
                >
                  Pausar
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
