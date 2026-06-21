import Link from 'next/link';
import { Bike, Instagram, Facebook, Twitter, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Bike className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold">AlquiMove RD</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Alquiler de equipos de movilidad en toda la República Dominicana.
              Muévete a tu ritmo.
            </p>
            <div className="flex gap-3 pt-1">
              {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-lg bg-muted transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="Red social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Plataforma</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/catalogo" className="hover:text-primary">Catálogo</Link></li>
              <li><Link href="/#como-funciona" className="hover:text-primary">Cómo funciona</Link></li>
              <li><Link href="/registro" className="hover:text-primary">Crear cuenta</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Para socios</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/#propietarios" className="hover:text-primary">Publica tu equipo</Link></li>
              <li><Link href="/#b2b" className="hover:text-primary">Hoteles y Tours</Link></li>
              <li><Link href="/login" className="hover:text-primary">Portal socios</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Soporte</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Centro de ayuda</Link></li>
              <li><Link href="#" className="hover:text-primary">Términos</Link></li>
              <li><Link href="#" className="hover:text-primary">Privacidad</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} AlquiMove RD. Todos los derechos reservados.</p>
          <p>Hecho con caribeño en Santo Domingo 🇩🇴</p>
        </div>
      </div>
    </footer>
  );
}
