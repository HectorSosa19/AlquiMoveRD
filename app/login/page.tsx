'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Bike, Mail, Lock, ArrowRight, Users, Store, Building2, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/lib/auth-context';
import type { RolUsuario } from '@/lib/data';

const accesosRapidos: { rol: RolUsuario; label: string; icon: typeof Users; color: string }[] = [
  { rol: 'arrendatario', label: 'Arrendatario', icon: Users, color: 'bg-primary/10 text-primary' },
  { rol: 'propietario', label: 'Propietario', icon: Store, color: 'bg-accent/10 text-accent' },
  { rol: 'hotel', label: 'Hotel / Tours', icon: Building2, color: 'bg-success/10 text-success' },
  { rol: 'admin', label: 'Admin', icon: Shield, color: 'bg-warning/10 text-warning' },
];

export default function LoginPage() {
  const { login, loginPorRol } = useAuth();
  const [email, setEmail] = useState('camila@demo.do');
  const [password, setPassword] = useState('demo1234');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const ok = login(email, password);
      if (!ok) toast.error('Credenciales no encontradas en demo');
      setLoading(false);
    }, 500);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="bg-hero-glow pointer-events-none absolute inset-x-0 top-0 h-96" />
      <div className="relative grid min-h-screen lg:grid-cols-2">
        {/* Panel izquierdo */}
        <div className="hidden flex-col justify-between bg-card p-12 text-foreground lg:flex">
          <Link href="/" className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Bike className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">AlquiMove RD</span>
          </Link>
          <div className="max-w-md">
            <h1 className="text-4xl font-bold leading-tight tracking-tight">
              Bienvenido de vuelta
            </h1>
            <p className="mt-4 text-muted-foreground">
              Tu plataforma de alquiler de equipos de movilidad en República
              Dominicana. Reserva, gestiona y muévete.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: '12k+', l: 'Reservas' },
                { v: '1,500+', l: 'Equipos' },
                { v: '4.8★', l: 'Rating' },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-2xl font-bold text-primary">{s.v}</p>
                  <p className="text-xs text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} AlquiMove RD
          </p>
        </div>

        {/* Formulario */}
        <div className="flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center lg:hidden">
              <Link href="/" className="inline-flex items-center gap-2">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Bike className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold">AlquiMove RD</span>
              </Link>
            </div>

            <Card className="animate-fade-up p-6 shadow-xl sm:p-8">
              <h2 className="text-2xl font-bold tracking-tight">
                Iniciar sesión
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Ingresa a tu cuenta para continuar.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <Label htmlFor="email">Correo electrónico</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-9"
                      placeholder="tucorreo@ejemplo.do"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="password">Contraseña</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-9"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-muted-foreground">
                    <input type="checkbox" className="rounded" /> Recordarme
                  </label>
                  <Link href="#" className="font-medium text-primary hover:underline">
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-xl"
                  disabled={loading}
                >
                  {loading ? 'Ingresando...' : 'Ingresar'}
                  {!loading && <ArrowRight className="h-4 w-4" />}
                </Button>
              </form>

              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground">
                  o prueba un rol demo
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {accesosRapidos.map((a) => (
                  <button
                    key={a.rol}
                    type="button"
                    onClick={() => loginPorRol(a.rol)}
                    className="flex items-center gap-2 rounded-xl border border-border p-3 text-left text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-muted/50"
                  >
                    <span className={`grid h-9 w-9 place-items-center rounded-lg ${a.color}`}>
                      <a.icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-medium">{a.label}</span>
                  </button>
                ))}
              </div>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                ¿No tienes una cuenta?{' '}
                <Link href="/registro" className="font-medium text-primary hover:underline">
                  Regístrate
                </Link>
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
