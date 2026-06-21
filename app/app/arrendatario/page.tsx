'use client';

import Link from 'next/link';
import {
  Calendar,
  Heart,
  Wallet,
  MapPin,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { StatCard } from '@/components/stat-card';
import { ReservaCard } from '@/components/reserva-card';
import { EquipoCard } from '@/components/equipo-card';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useFavoritos } from '@/hooks/use-favoritos';
import { reservasMock, equipos } from '@/lib/data';
import { precioRD } from '@/lib/format';
import { useAuth } from '@/lib/auth-context';

export default function ArrendatarioDashboard() {
  const { usuario } = useAuth();
  const { favoritos } = useFavoritos();
  const reservas = reservasMock;
  const activas = reservas.filter((r) => r.estado === 'activa');
  const pasadas = reservas.filter((r) => r.estado === 'completada');
  const totalGastado = reservas.reduce((s, r) => s + r.total, 0);
  const favs = equipos.filter((e) => favoritos.includes(e.id));
  const sugeridos = equipos.filter((e) => e.destacado).slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Bienvenida */}
      <div className="relative animate-fade-up overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-accent p-6 text-primary-foreground">
        <Sparkles className="absolute right-6 top-6 h-20 w-20 opacity-20" />
        <p className="text-sm text-primary-foreground/80">
          Hola de nuevo {usuario?.nombre.split(' ')[0]} 👋
        </p>
        <h2 className="mt-1 text-2xl font-bold">
          ¿Listo para tu próxima aventura?
        </h2>
        <p className="mt-1 text-sm text-primary-foreground/80">
          Tienes {activas.length} reserva{activas.length === 1 ? '' : 's'} activa{activas.length === 1 ? '' : 's'}.
        </p>
        <Button asChild variant="secondary" size="sm" className="mt-4 rounded-xl">
          <Link href="/catalogo">
            Explorar equipos <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          titulo="Reservas activas"
          valor={String(activas.length)}
          icon={Calendar}
          accent="primary"
        />
        <StatCard
          titulo="Reservas pasadas"
          valor={String(pasadas.length)}
          icon={Calendar}
          accent="success"
        />
        <StatCard
          titulo="Total gastado"
          valor={precioRD(totalGastado)}
          icon={Wallet}
          accent="accent"
        />
        <StatCard
          titulo="Favoritos"
          valor={String(favoritos.length)}
          icon={Heart}
          accent="warning"
        />
      </div>

      {/* Reservas activas */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Reservas activas</h2>
          <Link
            href="/app/arrendatario/reservas"
            className="text-sm font-medium text-primary hover:underline"
          >
            Ver todas
          </Link>
        </div>
        <div className="space-y-3">
          {activas.length === 0 ? (
            <Card className="flex animate-fade-in flex-col items-center gap-2 py-10 text-center text-muted-foreground">
              <Calendar className="h-8 w-8" />
              <p className="font-medium text-foreground">Sin reservas activas</p>
              <p className="text-sm">Reserva tu primer equipo ahora</p>
              <Button asChild size="sm" className="mt-2 rounded-xl">
                <Link href="/catalogo">Ver catálogo</Link>
              </Button>
            </Card>
          ) : (
            activas.slice(0, 2).map((r) => <ReservaCard key={r.id} reserva={r} />)
          )}
        </div>
      </section>

      {/* Favoritos */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Tus favoritos</h2>
          <Link
            href="/app/arrendatario/favoritos"
            className="text-sm font-medium text-primary hover:underline"
          >
            Ver todos
          </Link>
        </div>
        {favs.length === 0 ? (
          <Card className="flex animate-fade-in flex-col items-center gap-2 py-10 text-center text-muted-foreground">
            <Heart className="h-8 w-8" />
            <p className="font-medium text-foreground">Sin favoritos aún</p>
            <p className="text-sm">Guarda equipos tocando el corazón</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {favs.slice(0, 3).map((e, i) => (
              <div key={e.id} className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <EquipoCard equipo={e} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Sugeridos */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Sugeridos para ti</h2>
          <Link
            href="/catalogo"
            className="text-sm font-medium text-primary hover:underline"
          >
            Ver más
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sugeridos.map((e, i) => (
            <div key={e.id} className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <EquipoCard equipo={e} />
            </div>
          ))}
        </div>
      </section>

      {/* Historial reciente */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Historial reciente</h2>
        <div className="space-y-3">
          {pasadas.slice(0, 2).map((r) => (
            <ReservaCard key={r.id} reserva={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
