'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { reservasMock, reservasRecibidasMock } from '@/lib/data';
import { precioRD } from '@/lib/format';

const todas = [...reservasMock, ...reservasRecibidasMock];

export default function AdminReservasPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reservas</h1>
        <p className="text-sm text-muted-foreground">{todas.length} reservas en total</p>
      </div>
      <Card className="animate-fade-up overflow-hidden p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead className="hidden sm:table-cell">Fechas</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {todas.map((r, i) => (
              <TableRow key={r.id + i}>
                <TableCell className="font-mono text-xs">{r.id.toUpperCase()}</TableCell>
                <TableCell className="font-medium">{r.arrendatario}</TableCell>
                <TableCell className="hidden text-muted-foreground sm:table-cell">
                  {r.fechaInicio} → {r.fechaFin}
                </TableCell>
                <TableCell className="text-right font-semibold">{precioRD(r.total)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={
                    r.estado === 'activa' ? 'success' :
                    r.estado === 'pendiente' ? 'warning' :
                    r.estado === 'completada' ? 'secondary' : 'destructive'
                  } className="capitalize">
                    {r.estado}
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
