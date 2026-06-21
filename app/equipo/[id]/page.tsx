import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Star,
  MapPin,
  ShieldCheck,
  Calendar,
  Check,
  ArrowLeft,
} from 'lucide-react';
import { PublicNavbar } from '@/components/public-navbar';
import { Footer } from '@/components/footer';
import { Galeria } from '@/components/galeria';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { equipos, tipoEquipoLabels } from '@/lib/data';
import { precioRD } from '@/lib/format';

export function generateStaticParams() {
  return equipos.map((e) => ({ id: e.id }));
}

export default function EquipoDetalle({
  params,
}: {
  params: { id: string };
}) {
  const equipo = equipos.find((e) => e.id === params.id);
  if (!equipo) notFound();

  return (
    <div className="min-h-screen bg-secondary/30">
      <PublicNavbar />
      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
        <Button asChild variant="ghost" size="sm" className="mb-4">
          <Link href="/catalogo">
            <ArrowLeft className="h-4 w-4" /> Volver al catálogo
          </Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {/* Lado principal */}
          <div className="space-y-6">
            <Galeria imagenes={equipo.imagenes} />
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Badge variant="secondary" className="mb-2">
                    {tipoEquipoLabels[equipo.tipo]}
                  </Badge>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {equipo.nombre}
                  </h1>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {equipo.marca} · {equipo.modelo}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="font-bold">{equipo.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    · {equipo.numResenas} reseñas
                  </span>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {equipo.ubicacion}
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="mb-2 text-lg font-semibold">Descripción</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {equipo.descripcion}
              </p>
            </div>

            {/* Especificaciones */}
            <Card className="animate-fade-up p-5">
              <h2 className="mb-4 text-lg font-semibold">Especificaciones</h2>
              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {equipo.especificaciones.map((s) => (
                  <div key={s.etiqueta}>
                    <dt className="text-xs text-muted-foreground">
                      {s.etiqueta}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium">{s.valor}</dd>
                  </div>
                ))}
              </dl>
            </Card>

            {/* Reseñas */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Reseñas</h2>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span className="font-bold">{equipo.rating}</span>
                  <span className="text-sm text-muted-foreground">
                    · {equipo.numResenas} reseñas
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                {equipo.resenas.map((r, i) => (
                  <Card key={r.id} className="animate-fade-up p-4" style={{ animationDelay: `${i * 70}ms` }}>
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarImage src={r.avatarUrl} />
                        <AvatarFallback>{r.usuario[0]}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold">{r.usuario}</p>
                          <span className="text-xs text-muted-foreground">
                            {r.fecha}
                          </span>
                        </div>
                        <div className="mb-1.5 flex gap-0.5">
                          {Array.from({ length: r.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-warning text-warning"
                            />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {r.comentario}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Lado de reserva */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Card className="animate-fade-up space-y-4 p-5 shadow-lg">
              <div>
                <div className="flex items-end gap-1">
                  <span className="text-3xl font-bold text-primary">
                    {precioRD(equipo.precioPorDia)}
                  </span>
                  <span className="pb-1 text-sm text-muted-foreground">
                    /día
                  </span>
                </div>
                {equipo.tarifasCorporativas && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Tarifa corporativa: {precioRD(equipo.tarifasCorporativas)}/día
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-border p-3">
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Fechas
                  </label>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    Selecciona en la reserva
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-success" />
                  Cancelación gratis hasta 24h antes
                </div>
              </div>

              <Button asChild size="lg" className="w-full rounded-xl">
                <Link href={`/reservar/${equipo.id}`}>
                  Reservar ahora
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full rounded-xl">
                <Link href="/login">Guardar en favoritos</Link>
              </Button>

              <Separator />

              {/* Propietario */}
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={equipo.propietario.avatarUrl} />
                  <AvatarFallback>{equipo.propietario.nombre[0]}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    {equipo.propietario.nombre}
                  </p>
                  {equipo.propietario.empresa && (
                    <p className="text-xs text-muted-foreground">
                      {equipo.propietario.empresa}
                    </p>
                  )}
                  <div className="flex items-center gap-1 text-xs">
                    <Star className="h-3 w-3 fill-warning text-warning" />
                    <span>{equipo.propietario.rating}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
