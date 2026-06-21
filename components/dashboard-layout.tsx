'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  Calendar,
  Heart,
  User,
  LogOut,
  Bell,
  Menu,
  X,
  Bike,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/lib/auth-context';
import type { RolUsuario } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navPorRol: Record<RolUsuario, NavItem[]> = {
  arrendatario: [
    { href: '/app/arrendatario', label: 'Inicio', icon: LayoutDashboard },
    { href: '/app/arrendatario/reservas', label: 'Reservas', icon: Calendar },
    { href: '/app/arrendatario/favoritos', label: 'Favoritos', icon: Heart },
    { href: '/app/arrendatario/perfil', label: 'Perfil', icon: User },
  ],
  propietario: [
    { href: '/app/propietario', label: 'Inicio', icon: LayoutDashboard },
    { href: '/app/propietario/equipos', label: 'Equipos', icon: Bike },
    { href: '/app/propietario/reservas', label: 'Reservas', icon: Calendar },
    { href: '/app/propietario/perfil', label: 'Perfil', icon: User },
  ],
  hotel: [
    { href: '/app/hotel', label: 'Inicio', icon: LayoutDashboard },
    { href: '/app/hotel/flota', label: 'Flota', icon: Bike },
    { href: '/app/hotel/reservas', label: 'Reservas', icon: Calendar },
    { href: '/app/hotel/perfil', label: 'Perfil', icon: User },
  ],
  admin: [
    { href: '/app/admin', label: 'Métricas', icon: LayoutDashboard },
    { href: '/app/admin/usuarios', label: 'Usuarios', icon: User },
    { href: '/app/admin/equipos', label: 'Equipos', icon: Bike },
    { href: '/app/admin/reservas', label: 'Reservas', icon: Calendar },
  ],
};

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { usuario, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!usuario) return null;
  const items = navPorRol[usuario.rol];

  const rolLabel: Record<RolUsuario, string> = {
    arrendatario: 'Arrendatario',
    propietario: 'Propietario',
    hotel: 'Hotel / Tours',
    admin: 'Administrador',
  };

  const sidebar = (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-card lg:flex lg:flex-col">
      <div className="flex h-16 items-center gap-2 px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Bike className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">AlquiMove</span>
          <span className="text-sm font-semibold text-primary">RD</span>
        </Link>
      </div>
      <div className="px-4 py-4">
        <div className="rounded-2xl bg-secondary/60 p-3">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={usuario.avatarUrl} />
              <AvatarFallback>{usuario.nombre[0]}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {usuario.nombre}
              </p>
              <Badge variant="secondary" className="mt-0.5 text-xs">
                {rolLabel[usuario.rol]}
              </Badge>
            </div>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {items.map((item) => {
          const activo = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                activo
                  ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/20'
                  : 'text-muted-foreground hover:translate-x-0.5 hover:bg-muted hover:text-foreground',
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3">
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground transition-colors"
          onClick={logout}
        >
          <LogOut className="h-5 w-5" />
          Cerrar sesión
        </Button>
      </div>
    </aside>
  );

  const topbar = (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card/80 px-4 backdrop-blur lg:px-8">
      <div className="flex items-center gap-2 lg:hidden">
        <button
          aria-label="Menú"
          onClick={() => setMobileOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-xl hover:bg-muted"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/" className="flex items-center gap-1">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Bike className="h-4 w-4" />
          </div>
          <span className="font-bold">AlquiMove RD</span>
        </Link>
      </div>
      <div className="hidden lg:block">
        <h1 className="text-lg font-semibold">Hola, {usuario.nombre.split(' ')[0]}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button
          aria-label="Notificaciones"
          className="relative grid h-10 w-10 place-items-center rounded-xl hover:bg-muted"
        >
          <Bell className="h-5 w-5 text-muted-foreground" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-accent" />
        </button>
        <Avatar className="h-9 w-9">
          <AvatarImage src={usuario.avatarUrl} />
          <AvatarFallback>{usuario.nombre[0]}</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );

  const mobileDrawer = mobileOpen ? (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={() => setMobileOpen(false)}
      />
      <div className="absolute left-0 top-0 h-full w-72 bg-card p-4 shadow-xl animate-fade-in">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-bold">Menú</span>
          <button
            aria-label="Cerrar"
            onClick={() => setMobileOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-lg hover:bg-muted"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="space-y-1">
          {items.map((item) => {
            const activo = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  activo
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted',
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground"
            onClick={() => router.push('/login')}
          >
            <LogOut className="h-5 w-5" />
            Cerrar sesión
          </Button>
        </nav>
      </div>
    </div>
  ) : null;

  const bottomNav = (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-card/95 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-1.5">
        {items.slice(0, 4).map((item) => {
          const activo = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-w-[4rem] flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 transition-colors"
            >
              <Icon
                className={cn(
                  'h-5 w-5',
                  activo ? 'text-primary' : 'text-muted-foreground',
                )}
              />
              <span
                className={cn(
                  'text-[11px] font-medium',
                  activo ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-secondary/30">
      {sidebar}
      <div className="flex min-w-0 flex-1 flex-col">
        {topbar}
        <main className="flex-1 px-4 pb-24 pt-6 lg:px-8 lg:pb-8">
          {children}
        </main>
      </div>
      {mobileDrawer}
      {bottomNav}
    </div>
  );
}
