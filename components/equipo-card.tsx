'use client';

import Link from 'next/link';
import { Star, MapPin, Bike, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Equipo } from '@/lib/data';
import { tipoEquipoLabels } from '@/lib/data';
import { precioRD } from '@/lib/format';
import { useFavoritos } from '@/hooks/use-favoritos';
import { cn } from '@/lib/utils';

export function EquipoCard({ equipo }: { equipo: Equipo }) {
  const { esFavorito, toggle } = useFavoritos();
  const fav = esFavorito(equipo.id);

  return (
    <Link href={`/equipo/${equipo.id}`} className="group block">
      <Card className="overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={equipo.imagenes[0]}
            alt={equipo.nombre}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            <Badge className="glass border-0 text-foreground shadow-sm">
              {tipoEquipoLabels[equipo.tipo]}
            </Badge>
            <button
              type="button"
              aria-label="Favorito"
              onClick={(e) => {
                e.preventDefault();
                toggle(equipo.id);
              }}
              className="grid h-9 w-9 place-items-center rounded-full glass text-foreground transition-transform hover:scale-110 active:scale-95"
            >
              <Heart
                className={cn(
                  'h-4 w-4 transition-colors',
                  fav ? 'fill-accent text-accent' : 'text-foreground',
                )}
              />
            </button>
          </div>
          {!equipo.disponible && (
            <div className="absolute inset-0 grid place-items-center bg-background/60 backdrop-blur-sm">
              <Badge variant="secondary" className="text-sm">
                No disponible
              </Badge>
            </div>
          )}
        </div>
        <div className="space-y-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold leading-tight">{equipo.nombre}</h3>
            <div className="flex shrink-0 items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-warning text-warning" />
              <span className="font-medium">{equipo.rating}</span>
              <span className="text-muted-foreground">
                ({equipo.numResenas})
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            {equipo.ubicacion}
          </div>
          <div className="flex items-end justify-between pt-1">
            <div>
              <p className="text-lg font-bold text-primary">
                {precioRD(equipo.precioPorDia)}
              </p>
              <p className="text-xs text-muted-foreground">por día</p>
            </div>
            <Bike className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
