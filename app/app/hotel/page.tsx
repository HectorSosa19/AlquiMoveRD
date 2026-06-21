'use client';

import {
  Building2,
  Bike,
  Wallet,
  Calendar,
  Receipt,
  TrendingUp,
  Package,
  Users,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { StatCard } from '@/components/stat-card';
import { ReservaCard } from '@/components/reserva-card';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { reservasRecibidasMock, equipos } from '@/lib/data';
import { precioRD } from '@/lib/format';

const paquetes = [
  {
    nombre: 'Paquete Huésped Express',
    precio: 1800,
    duracion: '1 día',
    incluye: ['Scooter eléctrico', 'Casco', 'Entrega en hotel'],
    populares: true,
  },
  {
    nombre: 'Tour Caribe 3 días',
    precio: 4500,
    duracion: '3 días',
    incluye: ['Bicicleta de montaña', 'Tour guiado', 'Fotos'],
  },
  {
    nombre: 'Flota Corporativa',
    precio: 25000,
    duracion: 'Mensual',
    incluye: ['Hasta 10 equipos', 'Mantenimiento', 'Soporte 24/7'],
  },
];

const usoFlota = [
  { name: 'Disponibles', value: 8, color: 'hsl(173 52% 42%)' },
  { name: 'Reservados', value: 5, color: 'hsl(18 65% 56%)' },
  { name: 'Mantenimiento', value: 2, color: 'hsl(36 75% 52%)' },
];

const mensualData = [
  { mes: 'Ene', valor: 95000 },
  { mes: 'Feb', valor: 110000 },
  { mes: 'Mar', valor: 132000 },
  { mes: 'Abr', valor: 124000 },
  { mes: 'May', valor: 148000 },
  { mes: 'Jun', valor: 165000 },
];

export default function HotelDashboard() {
  const miFlota = equipos.filter((e) => e.propietario.empresa === 'Hotel Caribe Sol');
  const reservas = reservasRecibidasMock.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Panel corporativo</h1>
          <p className="text-sm text-muted-foreground">
            Hotel Caribe Sol · Punta Cana
          </p>
        </div>
        <Button className="rounded-xl">
          <Package className="h-4 w-4" /> Crear paquete B2B
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          titulo="Facturación mensual"
          valor={precioRD(165000)}
          icon={Receipt}
          cambio={11.5}
          accent="success"
        />
        <StatCard
          titulo="Equipos en flota"
          valor={String(miFlota.length)}
          icon={Bike}
          accent="primary"
        />
        <StatCard
          titulo="Reservas este mes"
          valor="54"
          icon={Calendar}
          cambio={8.2}
          accent="accent"
        />
        <StatCard
          titulo="Huéspedes atendidos"
          valor="180"
          icon={Users}
          accent="warning"
        />
      </div>

      {/* Gráficas */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="animate-fade-up p-5 transition-shadow hover:shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Facturación mensual</h2>
              <p className="text-xs text-muted-foreground">Ingresos B2B</p>
            </div>
            <Badge className="bg-success/10 text-success">
              <TrendingUp className="mr-1 h-3 w-3" /> +73%
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={mensualData}>
              <defs>
                <linearGradient id="b2b" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(18 65% 56%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(18 65% 56%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 18% 21%)" vertical={false} />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid hsl(215 18% 21%)', fontSize: 12 }}
                formatter={(v: number) => [precioRD(v), 'Ingresos']}
              />
              <Area type="monotone" dataKey="valor" stroke="hsl(18 65% 56%)" strokeWidth={2.5} fill="url(#b2b)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="animate-fade-up p-5 transition-shadow hover:shadow-lg" style={{ animationDelay: '80ms' }}>
          <div className="mb-4">
            <h2 className="font-semibold">Estado de la flota</h2>
            <p className="text-xs text-muted-foreground">15 equipos totales</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={usoFlota}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
              >
                {usoFlota.map((e, i) => (
                  <Cell key={i} fill={e.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid hsl(215 18% 21%)', fontSize: 12 }} />
              <Legend
                iconType="circle"
                wrapperStyle={{ fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Paquetes B2B */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Paquetes corporativos</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {paquetes.map((p, i) => (
            <Card
              key={p.nombre}
              className="relative animate-fade-up p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {p.populares && (
                <Badge className="absolute -top-2 right-4 bg-accent text-accent-foreground">
                  Popular
                </Badge>
              )}
              <h3 className="font-semibold">{p.nombre}</h3>
              <p className="text-xs text-muted-foreground">{p.duracion}</p>
              <p className="mt-2 text-2xl font-bold text-primary">
                {precioRD(p.precio)}
              </p>
              <ul className="mt-3 space-y-1.5">
                {p.incluye.map((i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {i}
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="mt-4 w-full rounded-xl" size="sm">
                Editar paquete
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Facturación tabla */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Facturación reciente</h2>
        <Card className="animate-fade-up overflow-hidden p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Concepto</TableHead>
                <TableHead>Período</TableHead>
                <TableHead className="text-right">Monto</TableHead>
                <TableHead className="text-right">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { c: 'Flota corporativa', p: 'Jun 2025', m: 165000, e: 'Pagada' },
                { c: 'Tour Caribe x4', p: 'Jun 2025', m: 18000, e: 'Pagada' },
                { c: 'Paquete huésped x12', p: 'May 2025', m: 21600, e: 'Procesando' },
                { c: 'Flota corporativa', p: 'May 2025', m: 148000, e: 'Pagada' },
              ].map((row, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{row.c}</TableCell>
                  <TableCell className="text-muted-foreground">{row.p}</TableCell>
                  <TableCell className="text-right font-semibold">{precioRD(row.m)}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={row.e === 'Pagada' ? 'success' : 'warning'}>
                      {row.e}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </section>

      {/* Reservas */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Reservas recientes</h2>
        <div className="space-y-3">
          {reservas.map((r) => (
            <ReservaCard key={r.id} reserva={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
