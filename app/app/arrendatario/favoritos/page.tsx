'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { EquipoCard } from '@/components/equipo-card';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useFavoritos } from '@/hooks/use-favoritos';
import { equipos } from '@/lib/data';

export default function FavoritosPage() {
  const { favoritos } = useFavoritos();
  const favs = equipos.filter((e) => favoritos.includes(e.id));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Favoritos</h1>
        <p className="text-sm text-muted-foreground">
          {favs.length} equipo{favs.length === 1 ? '' : 's'} guardado{favs.length === 1 ? '' : 's'}.
        </p>
      </div>
      {favs.length === 0 ? (
        <Card className="flex animate-fade-in flex-col items-center gap-3 py-16 text-center">
          <Heart className="h-10 w-10 text-muted-foreground" />
          <div>
            <p className="font-semibold">Aún no tienes favoritos</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Toca el corazón en cualquier equipo para guardarlo aquí.
            </p>
          </div>
          <Button asChild className="mt-2 rounded-xl">
            <Link href="/catalogo">Explorar catálogo</Link>
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favs.map((e, i) => (
            <div key={e.id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <EquipoCard equipo={e} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
