'use client';

import { useMemo, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { MapPin, SearchX, Map as MapIcon } from 'lucide-react';
import { PublicNavbar } from '@/components/public-navbar';
import { Footer } from '@/components/footer';
import { FiltrosBar, type Filtros } from '@/components/filtros-bar';
import { EquipoCard } from '@/components/equipo-card';
import { VistaToggle } from '@/components/vista-toggle';
import { GridSkeleton } from '@/components/skeletons';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { equipos } from '@/lib/data';

function CatalogoContent() {
  const params = useSearchParams();
  const initialTipo = params.get('tipo') ?? 'todos';
  const initialUbicacion = params.get('ubicacion') ?? 'todas';

  const [filtros, setFiltros] = useState<Filtros>({
    q: '',
    tipo: initialTipo as Filtros['tipo'],
    ubicacion: initialUbicacion as Filtros['ubicacion'],
    precioMax: 1000000,
    soloDisponibles: false,
  });
  const [vista, setVista] = useState<'lista' | 'mapa'>('lista');
  const [cargando, setCargando] = useState(true);

  useState(() => {
    const t = setTimeout(() => setCargando(false), 200);
    return () => clearTimeout(t);
  });

  const resultados = useMemo(() => {
    return equipos.filter((e) => {
      if (filtros.tipo !== 'todos' && e.tipo !== filtros.tipo) return false;
      if (filtros.ubicacion !== 'todas' && e.ubicacion !== filtros.ubicacion)
        return false;
      if (e.precioPorDia > filtros.precioMax) return false;
      if (filtros.soloDisponibles && !e.disponible) return false;
      if (filtros.q) {
        const q = filtros.q.toLowerCase();
        if (
          !e.nombre.toLowerCase().includes(q) &&
          !e.marca.toLowerCase().includes(q) &&
          !e.ubicacion.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [filtros]);

  return (
    <div className="min-h-screen bg-secondary/30">
      <PublicNavbar />
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Catálogo de equipos
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {resultados.length} equipos disponibles
          </p>
        </div>

        <div className="sticky top-16 z-20 mb-6 animate-fade-up">
          <FiltrosBar filtros={filtros} onChange={setFiltros} />
        </div>

        <div className="mb-4 flex items-center justify-end">
          <VistaToggle vista={vista} onChange={setVista} />
        </div>

        {cargando ? (
          <GridSkeleton n={8} />
        ) : vista === 'mapa' ? (
          <VistaMapa resultados={resultados} />
        ) : resultados.length === 0 ? (
          <EstadoVacio />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {resultados.map((eq, i) => (
              <div key={eq.id} className="animate-fade-up" style={{ animationDelay: `${(i % 8) * 50}ms` }}>
                <EquipoCard equipo={eq} />
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

function VistaMapa({ resultados }: { resultados: typeof equipos }) {
  return (
    <Card className="relative h-[600px] animate-fade-in overflow-hidden bg-gradient-to-br from-primary/5 via-secondary to-accent/5">
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary">
            <MapIcon className="h-8 w-8" />
          </div>
          <p className="font-semibold">Vista de mapa</p>
          <p className="text-sm text-muted-foreground">
            {resultados.length} equipos en el mapa
          </p>
        </div>
      </div>
      {/* Marcadores simulados */}
      <div className="absolute left-1/4 top-1/3">
        <MarcadorMapa label="Santo Domingo" count={resultados.filter((e) => e.ubicacion === 'Santo Domingo').length} />
      </div>
      <div className="absolute right-1/4 top-1/4">
        <MarcadorMapa label="Punta Cana" count={resultados.filter((e) => e.ubicacion === 'Punta Cana').length} />
      </div>
      <div className="absolute left-1/3 bottom-1/4">
        <MarcadorMapa label="Las Terrenas" count={resultados.filter((e) => e.ubicacion === 'Las Terrenas').length} />
      </div>
    </Card>
  );
}

function MarcadorMapa({ label, count }: { label: string; count: number }) {
  return (
    <div className="flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
      <Badge className="border-2 border-background bg-primary px-2 py-1 text-primary-foreground shadow-lg">
        {count}
      </Badge>
      <div className="h-2 w-2 -translate-y-1 rounded-full bg-primary" />
      <span className="mt-1 rounded-full bg-background/90 px-2 py-0.5 text-xs font-medium shadow">
        {label}
      </span>
    </div>
  );
}

function EstadoVacio() {
  return (
    <Card className="flex animate-fade-in flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-muted text-muted-foreground">
        <SearchX className="h-7 w-7" />
      </div>
      <div>
        <p className="font-semibold">Sin resultados</p>
        <p className="text-sm text-muted-foreground">
          Prueba ajustando los filtros de búsqueda
        </p>
      </div>
    </Card>
  );
}

export default function CatalogoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary/30" />}>
      <CatalogoContent />
    </Suspense>
  );
}
