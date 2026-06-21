'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { RolUsuario, Usuario } from '@/lib/data';
import { usuariosMock } from '@/lib/data';

interface AuthContextValue {
  usuario: Usuario | null;
  cargando: boolean;
  loginPorRol: (rol: RolUsuario) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'alquimove_usuario';

const rutasPorRol: Record<RolUsuario, string> = {
  arrendatario: '/app/arrendatario',
  propietario: '/app/propietario',
  hotel: '/app/hotel',
  admin: '/app/admin',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (guardado) {
      try {
        setUsuario(JSON.parse(guardado));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setCargando(false);
  }, []);

  const persistir = (u: Usuario | null) => {
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
    setUsuario(u);
  };

  const loginPorRol = (rol: RolUsuario) => {
    const u = usuariosMock.find((x) => x.rol === rol)!;
    persistir(u);
    router.push(rutasPorRol[rol]);
  };

  const login = (email: string, _password: string) => {
    const u = usuariosMock.find((x) => x.email === email);
    if (u) {
      persistir(u);
      router.push(rutasPorRol[u.rol]);
      return true;
    }
    return false;
  };

  const logout = () => {
    persistir(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{ usuario, cargando, loginPorRol, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
