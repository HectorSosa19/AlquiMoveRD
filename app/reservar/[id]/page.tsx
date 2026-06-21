'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  Check,
  ShieldCheck,
  CreditCard,
  Plus,
  Minus,
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { PublicNavbar } from '@/components/public-navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { equipos } from '@/lib/data';
import { precioRD } from '@/lib/format';

export default function ReservarPage({ params }: { params: { id: string } }) {
  const equipo = equipos.find((e) => e.id === params.id);
  const router = useRouter();
  const [inicio, setInicio] = useState('');
  const [fin, setFin] = useState('');
  const [extras, setExtras] = useState<string[]>([]);
  const [procesando, setProcesando] = useState(false);

  if (!equipo) {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center">
          <p className="font-semibold">Equipo no encontrado</p>
          <Button asChild className="mt-3">
            <Link href="/catalogo">Volver al catálogo</Link>
          </Button>
        </div>
      </div>
    );
  }

  const dias = inicio && fin
    ? Math.max(
        1,
        Math.ceil(
          (new Date(fin).getTime() - new Date(inicio).getTime()) / 86400000,
        ),
      )
    : 0;
  const subtotal = dias * equipo.precioPorDia;
  const extrasTotal = equipo.extras
    .filter((e) => extras.includes(e.nombre))
    .reduce((s, e) => s + e.precio * dias, 0);
  const servicio = Math.round(subtotal * 0.1);
  const total = subtotal + extrasTotal + servicio;

  const toggleExtra = (nombre: string) =>
    setExtras((p) =>
      p.includes(nombre) ? p.filter((x) => x !== nombre) : [...p, nombre],
    );

  const confirmar = () => {
    if (!inicio || !fin) {
      toast.error('Selecciona las fechas de reserva');
      return;
    }
    setProcesando(true);
    setTimeout(() => {
      toast.success('¡Reserva confirmada!');
      router.push('/app/arrendatario');
    }, 1200);
  };

  const aumentarDias = () => {
    if (!inicio) return;
    const d = dias + 1;
    const nuevaFin = new Date(inicio);
    nuevaFin.setDate(nuevaFin.getDate() + d);
    setFin(nuevaFin.toISOString().split('T')[0]);
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      <PublicNavbar />
      <div className="mx-auto max-w-5xl px-4 py-6 lg:px-8 lg:py-8">
        <Button asChild variant="ghost" size="sm" className="mb-4">
          <Link href={`/equipo/${equipo.id}`}>
            <ArrowLeft className="h-4 w-4" /> Volver al equipo
          </Link>
        </Button>

        <h1 className="mb-1 text-2xl font-bold tracking-tight sm:text-3xl">
          Reservar {equipo.nombre}
        </h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Revisa tu reserva y confirma en segundos.
        </p>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            {/* Fechas */}
            <Card className="animate-fade-up p-5">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <Calendar className="h-5 w-5 text-primary" /> Fechas
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="inicio">Fecha de inicio</Label>
                  <Input
                    id="inicio"
                    type="date"
                    value={inicio}
                    onChange={(e) => setInicio(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="fin">Fecha de fin</Label>
                  <Input
                    id="fin"
                    type="date"
                    value={fin}
                    onChange={(e) => setFin(e.target.value)}
                  />
                </div>
              </div>
              {dias > 0 && (
                <div className="mt-3 flex items-center justify-between rounded-xl bg-secondary/60 px-3 py-2">
                  <span className="text-sm text-muted-foreground">
                    {dias} {dias === 1 ? 'día' : 'días'}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={aumentarDias}
                      type="button"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>

            {/* Extras */}
            <Card className="animate-fade-up p-5" style={{ animationDelay: '80ms' }}>
              <h2 className="mb-1 text-lg font-semibold">Extras opcionales</h2>
              <p className="mb-4 text-sm text-muted-foreground">
                Personaliza tu reserva con estos complementos.
              </p>
              <div className="space-y-2">
                {equipo.extras.map((ext) => {
                  const sel = extras.includes(ext.nombre);
                  return (
                    <label
                      key={ext.nombre}
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-border p-3 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={sel}
                          onCheckedChange={() => toggleExtra(ext.nombre)}
                        />
                        <span className="text-sm font-medium">
                          {ext.nombre}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        +{precioRD(ext.precio)}/día
                      </span>
                    </label>
                  );
                })}
              </div>
            </Card>

            {/* Datos */}
            <Card className="animate-fade-up p-5" style={{ animationDelay: '160ms' }}>
              <h2 className="mb-4 text-lg font-semibold">Datos de contacto</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label>Nombre</Label>
                  <Input placeholder="Tu nombre" defaultValue="Camila Reyes" />
                </div>
                <div>
                  <Label>Teléfono</Label>
                  <Input placeholder="809-000-0000" defaultValue="809-555-0142" />
                </div>
                <div className="sm:col-span-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    placeholder="tucorreo@ejemplo.do"
                    defaultValue="camila@demo.do"
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Resumen */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Card className="animate-fade-up space-y-4 p-5 shadow-lg">
              <div className="flex gap-3">
                <div className="aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={equipo.imagenes[0]}
                    alt={equipo.nombre}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold leading-tight">{equipo.nombre}</p>
                  <p className="text-xs text-muted-foreground">
                    {equipo.ubicacion}
                  </p>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    {precioRD(equipo.precioPorDia)}/día
                  </Badge>
                </div>
              </div>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {dias} {dias === 1 ? 'día' : 'días'} × {precioRD(equipo.precioPorDia)}
                  </span>
                  <span>{precioRD(subtotal)}</span>
                </div>
                {extras.map((n) => {
                  const ext = equipo.extras.find((e) => e.nombre === n)!;
                  return (
                    <div key={n} className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{n}</span>
                      <span>+{precioRD(ext.precio * dias)}</span>
                    </div>
                  );
                })}
                <div className="flex justify-between text-muted-foreground">
                  <span>Servicio (10%)</span>
                  <span>{precioRD(servicio)}</span>
                </div>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-bold text-primary">
                  {precioRD(total)}
                </span>
              </div>
              <Button
                size="lg"
                className="w-full rounded-xl"
                onClick={confirmar}
                disabled={procesando}
              >
                {procesando ? (
                  'Procesando...'
                ) : (
                  <>
                    <Check className="h-4 w-4" /> Confirmar reserva
                  </>
                )}
              </Button>
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-success" />
                  Cancelación gratis hasta 24h antes
                </p>
                <p className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-primary" />
                  Pago seguro al recoger
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
