'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Search, MapPin, Calendar, Bike } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { tipoEquipoLabels, ubicacionesRD } from '@/lib/data';

export function BuscadorHero() {
  const router = useRouter();
  const [tipo, setTipo] = useState<string>('todos');
  const [ubicacion, setUbicacion] = useState<string>('todas');

  const buscar = () => {
    const params = new URLSearchParams();
    if (tipo !== 'todos') params.set('tipo', tipo);
    if (ubicacion !== 'todas') params.set('ubicacion', ubicacion);
    router.push(`/catalogo?${params.toString()}`);
  };

  return (
    <div className="glass rounded-2xl border border-white/10 p-3 shadow-xl shadow-primary/20 sm:p-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Tipo de equipo
          </label>
          <Select value={tipo} onValueChange={setTipo}>
            <SelectTrigger className="bg-background">
              <Bike className="h-4 w-4 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Cualquiera</SelectItem>
              {Object.entries(tipoEquipoLabels).map(([v, l]) => (
                <SelectItem key={v} value={v}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Ubicación
          </label>
          <Select value={ubicacion} onValueChange={setUbicacion}>
            <SelectTrigger className="bg-background">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todo el país</SelectItem>
              {ubicacionesRD.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Fechas
          </label>
          <Button
            variant="outline"
            className="w-full justify-start bg-background font-normal text-muted-foreground"
            onClick={buscar}
          >
            <Calendar className="h-4 w-4" />
            Cuándo
          </Button>
        </div>
        <div className="flex items-end">
          <Button onClick={buscar} className="w-full rounded-xl sm:w-auto" size="lg">
            <Search className="h-4 w-4" />
            Buscar
          </Button>
        </div>
      </div>
    </div>
  );
}
