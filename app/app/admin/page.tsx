'use client';

import {
  Users,
  Bike,
  Wallet,
  TrendingUp,
  MapPin,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { StatCard } from '@/components/stat-card';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { usuariosMock, equipos, reservasMock } from '@/lib/data';
import { precioRD } from '@/lib/format';

const kpisData = [
  { mes: 'Ene', usuarios: 820, reservas: 410, ingresos: 480000 },
  { mes: 'Feb', usuarios: 940, reservas: 470, ingresos: 520000 },
  { mes: 'Mar', usuarios: 1120, reservas: 560, ingresos: 610000 },
  { mes: 'Abr', usuarios: 1080, reservas: 540, ingresos: 590000 },
  { mes: 'May', usuarios: 1350, reservas: 680, ingresos: 740000 },
  { mes: 'Jun', usuarios: 1520, reservas: 760, ingresos: 820000 },
];

const ciudadesTop = [
  { ciudad: 'Santo Domingo', reservas: 284 },
  { ciudad: 'Punta Cana', reservas: 196 },
  { ciudad: 'Las Terrenas', reservas: 112 },
  { ciudad: 'Cabarete', reservas: 89 },
  { ciudad: 'Samaná', reservas: 64 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Panel global</h1>
        <p className="text-sm text-muted-foreground">
          Métricas y estado general de la plataforma.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          titulo="Usuarios totales"
          valor="12,540"
          icon={Users}
          cambio={14.2}
          accent="primary"
        />
        <StatCard
          titulo="Equipos publicados"
          valor={String(equipos.length + 1480)}
          icon={Bike}
          cambio={8.1}
          accent="accent"
        />
        <StatCard
          titulo="Reservas totales"
          valor="2,840"
          icon={TrendingUp}
          cambio={18.7}
          accent="success"
        />
        <StatCard
          titulo="Ingresos plataforma"
          valor={precioRD(820000)}
          icon={Wallet}
          cambio={11.3}
          accent="warning"
        />
      </div>

      {/* Gráficas */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="animate-fade-up p-5 transition-shadow hover:shadow-lg">
          <div className="mb-4">
            <h2 className="font-semibold">Crecimiento de usuarios</h2>
            <p className="text-xs text-muted-foreground">Últimos 6 meses</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={kpisData}>
              <defs>
                <linearGradient id="usuariosAdm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(173 52% 42%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(173 52% 42%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 18% 21%)" vertical={false} />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid hsl(215 18% 21%)', fontSize: 12 }} />
              <Area type="monotone" dataKey="usuarios" stroke="hsl(173 52% 42%)" strokeWidth={2.5} fill="url(#usuariosAdm)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="animate-fade-up p-5 transition-shadow hover:shadow-lg" style={{ animationDelay: '80ms' }}>
          <div className="mb-4">
            <h2 className="font-semibold">Reservas por ciudad</h2>
            <p className="text-xs text-muted-foreground">Top 5 ubicaciones</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={ciudadesTop} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 18% 21%)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="ciudad" type="category" tick={{ fontSize: 12, fill: 'hsl(212 12% 62%)' }} axisLine={false} tickLine={false} width={100} />
              <Tooltip cursor={{ fill: 'hsl(173 52% 42% / 0.08)' }} contentStyle={{ borderRadius: 12, border: '1px solid hsl(215 18% 21%)', fontSize: 12 }} />
              <Bar dataKey="reservas" fill="hsl(173 52% 42%)" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Tabla de usuarios */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Usuarios recientes</h2>
        <Card className="animate-fade-up overflow-hidden p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Usuario</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead className="hidden sm:table-cell">Email</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead className="text-right">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                ...usuariosMock,
                { id: 'x1', nombre: 'Rafael Núñez', email: 'raf@demo.do', rol: 'arrendatario' as const, ubicacion: 'Santiago', telefono: '', avatarUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80' },
                { id: 'x2', nombre: 'Laura Peguero', email: 'lau@demo.do', rol: 'propietario' as const, ubicacion: 'La Romana', telefono: '', avatarUrl: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=80' },
                { id: 'x3', nombre: 'Andrés Mejía', email: 'andres@demo.do', rol: 'arrendatario' as const, ubicacion: 'Punta Cana', telefono: '', avatarUrl: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=80' },
              ].map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={u.avatarUrl} />
                        <AvatarFallback>{u.nombre[0]}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{u.nombre}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {u.rol}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {u.email}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{u.ubicacion}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant="success">Activo</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </section>

      {/* Tabla de equipos */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Equipos destacados</h2>
        <Card className="animate-fade-up overflow-hidden p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Equipo</TableHead>
                <TableHead className="hidden sm:table-cell">Tipo</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead className="text-right">Precio/día</TableHead>
                <TableHead className="text-right">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {equipos.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-medium">{e.nombre}</TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell capitalize">{e.tipo}</TableCell>
                  <TableCell className="text-muted-foreground">{e.ubicacion}</TableCell>
                  <TableCell className="text-right font-semibold">{precioRD(e.precioPorDia)}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={e.disponible ? 'success' : 'destructive'}>
                      {e.disponible ? 'Disponible' : 'No disp.'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </section>

      {/* Reservas recientes */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Reservas recientes</h2>
        <Card className="animate-fade-up overflow-hidden p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead className="hidden sm:table-cell">Fechas</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-right">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reservasMock.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-xs">{r.id.toUpperCase()}</TableCell>
                  <TableCell className="font-medium">{r.arrendatario}</TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {r.fechaInicio} → {r.fechaFin}
                  </TableCell>
                  <TableCell className="text-right font-semibold">{precioRD(r.total)}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={
                      r.estado === 'activa' ? 'success' :
                      r.estado === 'pendiente' ? 'warning' :
                      r.estado === 'completada' ? 'secondary' : 'destructive'
                    } className="capitalize">
                      {r.estado}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </section>
    </div>
  );
}
