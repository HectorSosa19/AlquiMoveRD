'use client';

import { Mail, Phone, MapPin, LogOut, Shield, Star, Building2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/lib/auth-context';
import type { RolUsuario } from '@/lib/data';

const rolLabel: Record<RolUsuario, string> = {
  arrendatario: 'Arrendatario',
  propietario: 'Propietario',
  hotel: 'Hotel / Tours',
  admin: 'Administrador',
};

export function PerfilGenerico() {
  const { usuario, logout } = useAuth();
  if (!usuario) return null;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Mi perfil</h1>

      <Card className="animate-fade-up overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-primary to-accent" />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex items-end justify-between">
            <Avatar className="h-20 w-20 border-4 border-card">
              <AvatarImage src={usuario.avatarUrl} />
              <AvatarFallback>{usuario.nombre[0]}</AvatarFallback>
            </Avatar>
            <Badge className="mb-2">{rolLabel[usuario.rol]}</Badge>
          </div>
          <div className="mt-3 space-y-1">
            <h2 className="text-xl font-bold">{usuario.nombre}</h2>
            {usuario.empresa && (
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <Building2 className="h-4 w-4" /> {usuario.empresa}
              </p>
            )}
            {usuario.rating && (
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="h-4 w-4 fill-warning text-warning" /> {usuario.rating} · {usuario.reservasTotales ?? 0} reservas
              </p>
            )}
          </div>
        </div>
      </Card>

      <Card className="animate-fade-up p-6" style={{ animationDelay: '80ms' }}>
        <h3 className="mb-4 text-lg font-semibold">Datos personales</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Nombre</Label>
            <Input defaultValue={usuario.nombre} className="mt-1" />
          </div>
          <div>
            <Label>Email</Label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input defaultValue={usuario.email} className="pl-9" />
            </div>
          </div>
          <div>
            <Label>Teléfono</Label>
            <div className="relative mt-1">
              <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input defaultValue={usuario.telefono} className="pl-9" />
            </div>
          </div>
          <div>
            <Label>Ubicación</Label>
            <div className="relative mt-1">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input defaultValue={usuario.ubicacion} className="pl-9" />
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-2">
          <Button className="rounded-xl">Guardar cambios</Button>
          <Button variant="outline" className="rounded-xl">Cancelar</Button>
        </div>
      </Card>

      <Card className="animate-fade-up p-6" style={{ animationDelay: '160ms' }}>
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
          <Shield className="h-5 w-5 text-primary" /> Seguridad
        </h3>
        <Button variant="outline" className="rounded-xl">Cambiar contraseña</Button>
      </Card>

      <Separator />
      <Button
        variant="ghost"
        className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={logout}
      >
        <LogOut className="h-5 w-5" />
        Cerrar sesión
      </Button>
    </div>
  );
}
