'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { DashboardLayout } from '@/components/dashboard-layout';
import type { RolUsuario } from '@/lib/data';

const rutasValidas: Record<string, RolUsuario[]> = {
  '/app/arrendatario': ['arrendatario'],
  '/app/propietario': ['propietario'],
  '/app/hotel': ['hotel'],
  '/app/admin': ['admin'],
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { usuario, cargando } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (cargando) return;
    if (!usuario) {
      router.replace('/login');
      return;
    }
    const base = `/${pathname.split('/').slice(0, 3).join('/')}`;
    const permitidos = rutasValidas[base];
    if (permitidos && !permitidos.includes(usuario.rol)) {
      router.replace(`/app/${usuario.rol}`);
    }
  }, [usuario, cargando, pathname, router]);

  if (cargando || !usuario) {
    return (
      <div className="grid min-h-screen place-items-center bg-secondary/30">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
      </div>
    );
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}
