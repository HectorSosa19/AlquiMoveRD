'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Search,
  CalendarCheck,
  KeyRound,
  Star,
  Bike,
  Building2,
  Store,
  Users,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PublicNavbar } from '@/components/public-navbar';
import { Footer } from '@/components/footer';
import { BuscadorHero } from '@/components/buscador-hero';
import { EquipoCard } from '@/components/equipo-card';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { equipos, tipoEquipoLabels, type TipoEquipo } from '@/lib/data';

const pasos = [
  {
    icon: Search,
    titulo: 'Busca y elige',
    desc: 'Filtra por tipo, ubicación y precio. Encuentra el equipo perfecto en segundos.',
  },
  {
    icon: CalendarCheck,
    titulo: 'Reserva online',
    desc: 'Selecciona tus fechas y extras. Confirmación inmediata, sin llamadas.',
  },
  {
    icon: KeyRound,
    titulo: 'Recibe y muévete',
    desc: 'Coordina la entrega con el propietario y disfruta tu alquiler.',
  },
];

const categorias: TipoEquipo[] = [
  'moto',
  'scooter',
  'bicicleta',
  'atv',
  'golf',
  'compacto',
];

const iconosCategoria: Record<TipoEquipo, string> = {
  moto: '🏍️',
  scooter: '🛴',
  bicicleta: '🚲',
  atv: '🚙',
  golf: '⛳',
  compacto: '🚗',
};

const testimonios = [
  {
    nombre: 'Miguel Suazo',
    rol: 'Turista',
    avatar:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
    texto:
      'Alquilé una moto en Cabarete y todo fue súper fácil. La entregaron en el hotel y la recogieron igual. 10/10.',
    rating: 5,
  },
  {
    nombre: 'Rosa Beltré',
    rol: 'Arrendataria local',
    avatar:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    texto:
      'Reservé un scooter para moverme en Punta Cana sin depender de taxis. Ahorré muchísimo. Recomendadísimo.',
    rating: 5,
  },
  {
    nombre: 'Hotel Caribe Sol',
    rol: 'Socio B2B',
    avatar:
      'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=100',
    texto:
      'Gestionamos toda nuestra flota de carritos de golf dentro de AlquiMove. Facturación y reservas centralizadas.',
    rating: 5,
  },
];

export default function LandingPage() {
  const destacados = equipos.filter((e) => e.destacado).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[600px]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="secondary"
              className="mb-5 gap-1.5 rounded-full border-primary/20 bg-primary/10 px-3 py-1 text-primary"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Plataforma #1 de movilidad en RD
            </Badge>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Alquila tu equipo de movilidad y{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                muévete por RD
              </span>{' '}
              a tu ritmo
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg">
              Motos, scooters, bicicletas, ATVs y más en Santo Domingo, Punta
              Cana, Las Terrenas y toda la isla. Reserva en segundos.
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-4xl animate-fade-up">
            <BuscadorHero />
          </div>
          <div className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-success" /> Pagos seguros
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-primary" /> +12,000 reservas
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-warning text-warning" /> 4.8/5 promedio
            </span>
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="border-y border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Explora por categoría
              </h2>
              <p className="mt-1 text-muted-foreground">
                Elige el tipo de equipo que necesitas
              </p>
            </div>
            <Link
              href="/catalogo"
              className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:flex"
            >
              Ver todo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {categorias.map((cat, i) => (
              <Link
                key={cat}
                href={`/catalogo?tipo=${cat}`}
                className="group animate-fade-up rounded-2xl border border-border bg-card p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="mb-2 text-3xl transition-transform group-hover:scale-110">
                  {iconosCategoria[cat]}
                </div>
                <p className="text-xs font-medium sm:text-sm">
                  {tipoEquipoLabels[cat]}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-10 text-center">
          <Badge variant="secondary" className="mb-3">
            Simple y rápido
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            ¿Cómo funciona?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Tres pasos para reservar tu equipo y empezar a moverte.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {pasos.map((p, i) => (
            <Card
              key={p.titulo}
              className="relative animate-fade-up overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <span className="absolute right-4 top-2 text-6xl font-black text-primary/5">
                {i + 1}
              </span>
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold">{p.titulo}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Equipos destacados */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Equipos destacados
              </h2>
              <p className="mt-1 text-muted-foreground">
                Los mejor valorados esta semana
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/catalogo">
                Ver catálogo <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {destacados.map((eq, i) => (
              <div
                key={eq.id}
                className="animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <EquipoCard equipo={eq} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bloque propietarios */}
      <section id="propietarios" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-accent/20 blur-2xl" />
            <Card className="relative overflow-hidden border-primary/20 p-0">
              <div className="aspect-video bg-gradient-to-br from-primary/15 via-secondary to-accent/10" />
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
                {[
                  { icon: Bike, v: '24', l: 'Equipos' },
                  { icon: CalendarCheck, v: '540', l: 'Reservas' },
                  { icon: Star, v: '4.8', l: 'Rating' },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="glass rounded-xl p-3 text-center shadow"
                  >
                    <s.icon className="mx-auto mb-1 h-4 w-4 text-primary" />
                    <p className="text-lg font-bold">{s.v}</p>
                    <p className="text-[11px] text-muted-foreground">{s.l}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div>
            <Badge className="mb-3 bg-accent/15 text-accent">
              <Store className="mr-1 h-3.5 w-3.5" /> Para propietarios
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Publica tu equipo y genera ingresos
            </h2>
            <p className="mt-3 text-muted-foreground">
              ¿Tienes una moto, bicicleta o ATV sin usar? Ponlo a generar ingresos
              desde el primer día. Tú pones el precio, nosotros nos encargamos del
              resto.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Publicación gratuita en minutos',
                'Gestiona reservas y calendario desde el celular',
                'Recibe pagos seguros y seguimiento de ingresos',
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                  <span className="text-sm">{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <Button asChild size="lg" className="rounded-xl">
                <Link href="/registro">
                  Publicar mi equipo <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl">
                <Link href="/login">Saber más</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Bloque B2B */}
      <section
        id="b2b"
        className="relative overflow-hidden bg-card text-foreground"
      >
        <div className="bg-hero-glow pointer-events-none absolute inset-x-0 top-0 h-96 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge className="mb-3 bg-primary/20 text-primary">
                <Building2 className="mr-1 h-3.5 w-3.5" /> Hoteles y Tours
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Flotas corporativas para hoteles y empresas de tours
              </h2>
              <p className="mt-3 text-muted-foreground">
                Gestiona toda tu flota de movilidad con tarifas corporativas,
                paquetes para huéspedes y facturación centralizada. Diseñado para
                el sector turístico dominicano.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { v: '-30%', l: 'Tarifas B2B' },
                  { v: '24/7', l: 'Soporte' },
                  { v: 'Ilimitado', l: 'Equipos' },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl bg-muted p-4">
                    <p className="text-2xl font-bold text-primary">{s.v}</p>
                    <p className="text-xs text-muted-foreground">{s.l}</p>
                  </div>
                ))}
              </div>
              <Button asChild size="lg" className="mt-8 rounded-xl">
                <Link href="/registro">
                  Solicitar acceso B2B <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <Card className="border-border bg-background/40 p-6 text-foreground backdrop-blur">
              <h3 className="mb-4 text-lg font-semibold">
                Plan empresarial incluye
              </h3>
              <ul className="space-y-3">
                {[
                  'Tarifas corporativas y paquetes por temporada',
                  'Panel de gestión de flota en tiempo real',
                  'Reservas grupales para huéspedes y tours',
                  'Facturación mensual consolidada',
                  'Soporte dedicado y capacitación de personal',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {b}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-10 text-center">
          <Badge variant="secondary" className="mb-3">
            Reseñas reales
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Lo que dicen nuestros usuarios
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonios.map((t, i) => (
            <Card
              key={t.nombre}
              className="animate-fade-up p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-warning text-warning"
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-foreground/90">
                “{t.texto}”
              </p>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.nombre}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold">{t.nombre}</p>
                  <p className="text-xs text-muted-foreground">{t.rol}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-8 text-center text-primary-foreground sm:p-14">
          <div className="bg-hero-glow pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              ¿Listo para moverte?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-foreground/90">
              Crea tu cuenta gratuita y reserva tu primer equipo en menos de 2
              minutos.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="secondary" className="rounded-xl">
                <Link href="/registro">Crear cuenta gratis</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link href="/catalogo">Explorar catálogo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
