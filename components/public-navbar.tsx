'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Bike, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const enlaces = [
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/#propietarios', label: 'Soy propietario' },
  { href: '/#b2b', label: 'Hoteles y Tours' },
];

export function PublicNavbar() {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/30">
            <Bike className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            AlquiMove
            <span className="text-primary"> RD</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {e.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="ghost" size="sm">
            <Link href="/login">Iniciar sesión</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/registro">Registrarse</Link>
          </Button>
        </div>
        <button
          aria-label="Menú"
          onClick={() => setAbierto((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl hover:bg-muted md:hidden"
        >
          {abierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <div
        className={cn(
          'overflow-hidden border-t border-border/60 bg-background md:hidden',
          abierto ? 'max-h-80' : 'max-h-0',
        )}
        style={{ transition: 'max-height 0.3s ease' }}
      >
        <nav className="flex flex-col gap-1 px-4 py-3">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              onClick={() => setAbierto(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted"
            >
              {e.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2">
            <Button asChild variant="outline" size="sm" className="flex-1">
              <Link href="/login" onClick={() => setAbierto(false)}>
                Iniciar sesión
              </Link>
            </Button>
            <Button asChild size="sm" className="flex-1">
              <Link href="/registro" onClick={() => setAbierto(false)}>
                Registrarse
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
