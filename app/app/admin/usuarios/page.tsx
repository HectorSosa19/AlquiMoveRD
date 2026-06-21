'use client';

import { useState } from 'react';
import { Search, Users as UsersIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { usuariosMock, type RolUsuario } from '@/lib/data';

const usuariosExtra: (typeof usuariosMock)[number] extends never ? never : Array<{
  id: string; nombre: string; email: string; rol: RolUsuario; ubicacion: string; telefono: string; avatarUrl: string;
}> = [
  ...usuariosMock,
  { id: 'x1', nombre: 'Rafael Núñez', email: 'raf@demo.do', rol: 'arrendatario', ubicacion: 'Santiago', telefono: '809-555-0101', avatarUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80' },
  { id: 'x2', nombre: 'Laura Peguero', email: 'lau@demo.do', rol: 'propietario', ubicacion: 'La Romana', telefono: '809-555-0102', avatarUrl: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=80' },
  { id: 'x3', nombre: 'Andrés Mejía', email: 'andres@demo.do', rol: 'arrendatario', ubicacion: 'Punta Cana', telefono: '809-555-0103', avatarUrl: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=80' },
  { id: 'x4', nombre: 'Mariana López', email: 'mari@demo.do', rol: 'hotel', ubicacion: 'Bayahíbe', telefono: '809-555-0104', avatarUrl: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=80' },
];

export default function AdminUsuariosPage() {
  const [q, setQ] = useState('');
  const filtrados = q
    ? usuariosExtra.filter(
        (u) => u.nombre.toLowerCase().includes(q.toLowerCase()) || u.email.includes(q.toLowerCase()),
      )
    : usuariosExtra;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Usuarios</h1>
        <p className="text-sm text-muted-foreground">{usuariosExtra.length} usuarios registrados</p>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Buscar usuario..." value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
      </div>
      <Card className="animate-fade-up overflow-hidden p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Usuario</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead className="hidden sm:table-cell">Email</TableHead>
              <TableHead>Ubicación</TableHead>
              <TableHead className="text-right">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtrados.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={u.avatarUrl} />
                      <AvatarFallback>{u.nombre[0]}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{u.nombre}</span>
                  </div>
                </TableCell>
                <TableCell><Badge variant="outline" className="capitalize">{u.rol}</Badge></TableCell>
                <TableCell className="hidden text-muted-foreground sm:table-cell">{u.email}</TableCell>
                <TableCell className="text-muted-foreground">{u.ubicacion}</TableCell>
                <TableCell className="text-right"><Badge variant="success">Activo</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
