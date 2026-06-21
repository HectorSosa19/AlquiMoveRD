'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { equipos } from '@/lib/data';
import { precioRD } from '@/lib/format';

export default function AdminEquiposPage() {
  const [q, setQ] = useState('');
  const filtrados = q ? equipos.filter((e) => e.nombre.toLowerCase().includes(q.toLowerCase())) : equipos;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Equipos</h1>
        <p className="text-sm text-muted-foreground">{equipos.length} equipos publicados</p>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Buscar equipo..." value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
      </div>
      <Card className="animate-fade-up overflow-hidden p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Equipo</TableHead>
              <TableHead className="hidden sm:table-cell">Tipo</TableHead>
              <TableHead>Ubicación</TableHead>
              <TableHead className="text-right">Precio/día</TableHead>
              <TableHead className="text-right">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtrados.map((e) => (
              <TableRow key={e.id}>
                <TableCell className="font-medium">{e.nombre}</TableCell>
                <TableCell className="hidden text-muted-foreground capitalize sm:table-cell">{e.tipo}</TableCell>
                <TableCell className="text-muted-foreground">{e.ubicacion}</TableCell>
                <TableCell className="text-right font-semibold">{precioRD(e.precioPorDia)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={e.disponible ? 'success' : 'destructive'}>
                    {e.disponible ? 'Disponible' : 'No disp.'}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
