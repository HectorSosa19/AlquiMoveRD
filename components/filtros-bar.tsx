'use client';

import { Search, MapPin, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { TipoEquipo } from '@/lib/data';
import { tipoEquipoLabels, ubicacionesRD } from '@/lib/data';

export interface Filtros {
  q: string;
  tipo: TipoEquipo | 'todos';
  ubicacion: string | 'todas';
  precioMax: number;
  soloDisponibles: boolean;
}

interface FiltrosBarProps {
  filtros: Filtros;
  onChange: (f: Filtros) => void;
  onBuscar?: () => void;
  compacto?: boolean;
}

export function FiltrosBar({
  filtros,
  onChange,
  onBuscar,
  compacto,
}: FiltrosBarProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Busca un equipo, marca o modelo..."
            value={filtros.q}
            onChange={(e) => onChange({ ...filtros, q: e.target.value })}
            className="rounded-xl pl-9"
          />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex">
          {!compacto && (
            <Select
              value={filtros.tipo}
              onValueChange={(v) =>
                onChange({ ...filtros, tipo: v as Filtros['tipo'] })
              }
            >
              <SelectTrigger className="w-full lg:w-[160px]">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los tipos</SelectItem>
                {Object.entries(tipoEquipoLabels).map(([v, label]) => (
                  <SelectItem key={v} value={v}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <Select
            value={filtros.ubicacion}
            onValueChange={(v) => onChange({ ...filtros, ubicacion: v })}
          >
            <SelectTrigger className="w-full lg:w-[160px]">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                <SelectValue placeholder="Ubicación" />
              </span>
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
          {!compacto && (
            <Select
              value={String(filtros.precioMax)}
              onValueChange={(v) =>
                onChange({ ...filtros, precioMax: Number(v) })
              }
            >
              <SelectTrigger className="w-full lg:w-[150px]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
                <SelectValue placeholder="Precio" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3000">Hasta RD$ 3,000</SelectItem>
                <SelectItem value="2000">Hasta RD$ 2,000</SelectItem>
                <SelectItem value="1500">Hasta RD$ 1,500</SelectItem>
                <SelectItem value="1000000">Sin límite</SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>
        {!compacto && (
          <Button
            variant={filtros.soloDisponibles ? 'default' : 'outline'}
            onClick={() =>
              onChange({ ...filtros, soloDisponibles: !filtros.soloDisponibles })
            }
            className="rounded-xl"
          >
            {filtros.soloDisponibles ? 'Disponibles' : 'Todos'}
          </Button>
        )}
        {onBuscar && (
          <Button onClick={onBuscar} className="rounded-xl">
            <Search className="h-4 w-4" />
            Buscar
          </Button>
        )}
      </div>
    </div>
  );
}
