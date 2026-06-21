'use client';

import Link from 'next/link';
import { Wallet, Bike, Calendar, Star, Plus, ArrowRight, TrendingUp } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { StatCard } from '@/components/stat-card';
import { ReservaCard } from '@/components/reserva-card';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { reservasRecibidasMock, equipos } from '@/lib/data';
import { precioRD } from '@/lib/format';
import { useAuth } from '@/lib/auth-context';

const ingresosData = [
  { mes: 'Ene', valor: 28000 },
  { mes: 'Feb', valor: 32000 },
  { mes: 'Mar', valor: 41000 },
  { mes: 'Abr', valor: 38000 },
  { mes: 'May', valor: 47000 },
  { mes: 'Jun', valor: 52000 },
];

const reservasPorTipo = [
  { tipo: 'Moto', reservas: 18 },
  { tipo: 'Scooter', reservas: 12 },
  { tipo: 'Bici', reservas: 9 },
  { tipo: 'ATV', reservas: 14 },
];

export default function PropietarioDashboard() {
  const { usuario } = useAuth();
  const misEquipos = equipos.filter(
    (e) => e.propietario.nombre === 'José Martínez',
  );
  const reservasRecibidas = reservasRecibidasMock;
  const ingresosMes = ingresosData[ingresosData.length - 1].valor;

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Panel de propietario
          </h1>
          <p className="text-sm text-muted-foreground">
            Gestiona tus equipos, reservas e ingresos.
          </p>
        </div>
        <Button asChild className="rounded-xl">
          <Link href="/app/propietario/nuevo">
            <Plus className="h-4 w-4" /> Agregar equipo
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          titulo="Ingresos del mes"
          valor={precioRD(ingresosMes)}
          icon={Wallet}
          cambio={10.6}
          accent="success"
        />
        <StatCard
          titulo="Equipos publicados"
          valor={String(misEquipos.length)}
          icon={Bike}
          accent="primary"
        />
        <StatCard
          titulo="Reservas activas"
          valor={String(reservasRecibidas.filter((r) => r.estado === 'activa').length)}
          icon={Calendar}
          accent="accent"
        />
        <StatCard
          titulo="Rating promedio"
          valor={`${usuario?.rating ?? 4.8}★`}
          icon={Star}
          accent="warning"
        />
      </div>

      {/* Gráficas */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="animate-fade-up p-5 transition-shadow hover:shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Ingresos mensuales</h2>
              <p className="text-xs text-muted-foreground">Últimos 6 meses</p>
            </div>
            <Badge className="bg-success/10 text-success">
              <TrendingUp className="mr-1 h-3 w-3" /> +86%
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={ingresosData}>
              <defs>
                <linearGradient id="ingresos" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(173 52% 42%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(173 52% 42%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 18% 21%)" vertical={false} />
              <XAxis
                dataKey="mes"
                tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid hsl(215 18% 21%)',
                  fontSize: 12,
                }}
                formatter={(v: number) => [precioRD(v), 'Ingresos']}
              />
              <Area
                type="monotone"
                dataKey="valor"
                stroke="hsl(173 52% 42%)"
                strokeWidth={2.5}
                fill="url(#ingresos)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="animate-fade-up p-5 transition-shadow hover:shadow-lg" style={{ animationDelay: '80ms' }}>
          <div className="mb-4">
            <h2 className="font-semibold">Reservas por tipo</h2>
            <p className="text-xs text-muted-foreground">Distribución de tus equipos</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={reservasPorTipo}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 18% 21%)" vertical={false} />
              <XAxis
                dataKey="tipo"
                tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: 'hsl(173 52% 42% / 0.08)' }}
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid hsl(215 18% 21%)',
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="reservas"
                fill="hsl(18 65% 56%)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Mis equipos */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Mis equipos</h2>
          <Link
            href="/app/propietario/equipos"
            className="text-sm font-medium text-primary hover:underline"
          >
            Ver todos
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {misEquipos.slice(0, 3).map((e, i) => (
            <MisEquiposCard key={e.id} id={e.id} nombre={e.nombre} img={e.imagenes[0]} precio={e.precioPorDia} disponible={e.disponible} reservas={e.numResenas} rating={e.rating} delay={i * 70} />
          ))}
          <button
            onClick={() => (window.location.href = '/app/propietario/nuevo')}
            className="flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
          >
            <Plus className="h-8 w-8" />
            <span className="font-medium">Publicar nuevo equipo</span>
          </button>
        </div>
      </section>

      {/* Reservas recibidas */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Reservas recibidas</h2>
          <Link
            href="/app/propietario/reservas"
            className="text-sm font-medium text-primary hover:underline"
          >
            Ver todas
          </Link>
        </div>
        <div className="space-y-3">
          {reservasRecibidas.slice(0, 3).map((r) => (
            <ReservaCard key={r.id} reserva={r} />
          ))}
        </div>
      </section>
    </div>
  );
}

function MisEquiposCard({
  id,
  nombre,
  img,
  precio,
  disponible,
  reservas,
  rating,
  delay = 0,
}: {
  id: string;
  nombre: string;
  img: string;
  precio: number;
  disponible: boolean;
  reservas: number;
  rating: number;
  delay?: number;
}) {
  return (
    <Card
      className="group animate-fade-up overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={img}
          alt={nombre}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge
          className={`absolute right-3 top-3 ${
            disponible
              ? 'bg-success/90 text-success-foreground'
              : 'bg-destructive/90 text-destructive-foreground'
          }`}
        >
          {disponible ? 'Disponible' : 'Ocupado'}
        </Badge>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <Link
            href={`/equipo/${id}`}
            className="font-semibold leading-tight hover:underline"
          >
            {nombre}
          </Link>
          <span className="flex items-center gap-1 text-sm">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            {rating}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between text-sm text-muted-foreground">
          <span>{precioRD(precio)}/día</span>
          <span>{reservas} reservas</span>
        </div>
      </div>
    </Card>
  );
}
