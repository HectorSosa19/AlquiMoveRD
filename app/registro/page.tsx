'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Bike, Users, Store, Building2, ArrowRight, Check, Mail, Lock, User, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/lib/auth-context';
import type { RolUsuario } from '@/lib/data';
import { ubicacionesRD } from '@/lib/data';
import { cn } from '@/lib/utils';

const perfiles: {
  rol: RolUsuario;
  titulo: string;
  desc: string;
  icon: typeof Users;
  color: string;
}[] = [
  {
    rol: 'arrendatario',
    titulo: 'Arrendatario',
    desc: 'Quiero alquilar equipos',
    icon: Users,
    color: 'bg-primary/10 text-primary border-primary/30',
  },
  {
    rol: 'propietario',
    titulo: 'Propietario',
    desc: 'Tengo equipos para alquilar',
    icon: Store,
    color: 'bg-accent/10 text-accent border-accent/30',
  },
  {
    rol: 'hotel',
    titulo: 'Hotel / Tours',
    desc: 'Gestión de flota corporativa',
    icon: Building2,
    color: 'bg-success/10 text-success border-success/30',
  },
];

export default function RegistroPage() {
  const { loginPorRol } = useAuth();
  const [rol, setRol] = useState<RolUsuario | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    password: '',
    ubicacion: '',
    empresa: '',
  });

  const set = (k: keyof typeof form, v: string) =>
    setForm((p) => ({ ...p, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rol) return toast.error('Selecciona un tipo de perfil');
    setLoading(true);
    setTimeout(() => {
      toast.success('¡Cuenta creada!');
      loginPorRol(rol);
    }, 800);
  };

  return (
    <div className="relative min-h-screen bg-secondary/30">
      <div className="bg-hero-glow pointer-events-none absolute inset-x-0 top-0 h-72" />
      <header className="relative">
        <div className="mx-auto max-w-3xl px-4 py-6">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Bike className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">AlquiMove RD</span>
          </Link>
        </div>
      </header>

      <main className="relative mx-auto max-w-3xl px-4 pb-16">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Crear cuenta</h1>
          <p className="mt-2 text-muted-foreground">
            Regístrate gratis y empieza a moverte por RD.
          </p>
        </div>

        {!rol && (
          <div className="space-y-3 animate-fade-in">
            <h2 className="text-sm font-semibold text-muted-foreground">
              Paso 1 — ¿Qué tipo de perfil quieres crear?
            </h2>
            {perfiles.map((p) => (
              <button
                key={p.rol}
                onClick={() => setRol(p.rol)}
                className="flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className={cn('grid h-12 w-12 place-items-center rounded-xl border', p.color)}>
                  <p.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{p.titulo}</p>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </button>
            ))}
          </div>
        )}

        {rol && (
          <Card className="p-6 shadow-xl sm:p-8 animate-fade-in">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Paso 2 — Completa tus datos
              </h2>
              <button
                onClick={() => setRol(null)}
                className="text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Cambiar perfil
              </button>
            </div>

            <form onSubmit={submit} className="space-y-4">
              {rol === 'hotel' && (
                <div>
                  <Label htmlFor="empresa">Nombre de la empresa</Label>
                  <Input
                    id="empresa"
                    value={form.empresa}
                    onChange={(e) => set('empresa', e.target.value)}
                    placeholder="Hotel / Tours SRL"
                    required
                  />
                </div>
              )}
              <div>
                <Label htmlFor="nombre">
                  {rol === 'hotel' ? 'Nombre del contacto' : 'Nombre completo'}
                </Label>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="nombre"
                    value={form.nombre}
                    onChange={(e) => set('nombre', e.target.value)}
                    className="pl-9"
                    placeholder="Tu nombre"
                    required
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="email">Correo electrónico</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      className="pl-9"
                      placeholder="tucorreo@ejemplo.do"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="tel">Teléfono</Label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="tel"
                      value={form.telefono}
                      onChange={(e) => set('telefono', e.target.value)}
                      className="pl-9"
                      placeholder="809-000-0000"
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>Ubicación</Label>
                  <Select
                    value={form.ubicacion}
                    onValueChange={(v) => set('ubicacion', v)}
                  >
                    <SelectTrigger className="mt-1">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                    <SelectContent>
                      {ubicacionesRD.map((u) => (
                        <SelectItem key={u} value={u}>
                          {u}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="pass">Contraseña</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="pass"
                      type="password"
                      value={form.password}
                      onChange={(e) => set('password', e.target.value)}
                      className="pl-9"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>
              </div>
              <label className="flex items-start gap-2 pt-2 text-sm text-muted-foreground">
                <input type="checkbox" required className="mt-0.5 rounded" />
                Acepto los <Link href="#" className="text-primary hover:underline">Términos</Link> y la{' '}
                <Link href="#" className="text-primary hover:underline">Política de privacidad</Link>
              </label>
              <Button
                type="submit"
                size="lg"
                className="w-full rounded-xl"
                disabled={loading}
              >
                {loading ? 'Creando cuenta...' : 'Crear cuenta'}
                {!loading && <Check className="h-4 w-4" />}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              ¿Ya tienes una cuenta?{' '}
              <Link href="/login" className="font-medium text-primary hover:underline">
                Inicia sesión
              </Link>
            </p>
          </Card>
        )}
      </main>
    </div>
  );
}
