'use client';

import { useState } from 'react';
import { ArrowLeft, ImagePlus, Check } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { tipoEquipoLabels, ubicacionesRD, type TipoEquipo } from '@/lib/data';

export default function NuevoEquipoPage() {
  const router = useRouter();
  const [tipo, setTipo] = useState<TipoEquipo>('moto');
  const [guardando, setGuardando] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true);
    setTimeout(() => {
      toast.success('¡Equipo publicado correctamente!');
      router.push('/app/propietario/equipos');
    }, 1000);
  };

  return (
    <div className="space-y-5">
      <Button asChild variant="ghost" size="sm">
        <Link href="/app/propietario">
          <ArrowLeft className="h-4 w-4" /> Volver al panel
        </Link>
      </Button>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Publicar nuevo equipo</h1>
        <p className="text-sm text-muted-foreground">
          Completa los datos de tu equipo para empezar a recibir reservas.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-5">
        {/* Fotos */}
        <Card className="p-5">
          <h2 className="mb-1 text-lg font-semibold">Fotos</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Sube al menos 3 fotos de buena calidad.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <ImagePlus className="h-6 w-6" />
                <span className="text-xs">Foto {i + 1}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Datos */}
        <Card className="space-y-4 p-5">
          <h2 className="text-lg font-semibold">Información general</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Nombre del anuncio</Label>
              <Input
                placeholder="Ej: Yamaha NMAX 155"
                className="mt-1"
                required
              />
            </div>
            <div>
              <Label>Tipo de equipo</Label>
              <Select
                value={tipo}
                onValueChange={(v) => setTipo(v as TipoEquipo)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(tipoEquipoLabels).map(([v, l]) => (
                    <SelectItem key={v} value={v}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Marca</Label>
              <Input placeholder="Ej: Yamaha" className="mt-1" required />
            </div>
            <div>
              <Label>Modelo</Label>
              <Input placeholder="Ej: NMAX 2024" className="mt-1" required />
            </div>
          </div>
          <div>
            <Label>Descripción</Label>
            <Textarea
              placeholder="Describe tu equipo, estado, condiciones, etc."
              className="mt-1 min-h-[100px]"
              required
            />
          </div>
          <div>
            <Label>Ubicación</Label>
            <Select defaultValue="Santo Domingo">
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ubicacionesRD.map((u) => (
                  <SelectItem key={u} value={u}>
                    {u}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Precio */}
        <Card className="space-y-4 p-5">
          <h2 className="text-lg font-semibold">Precio y extras</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Precio por día (RD$)</Label>
              <Input type="number" placeholder="950" className="mt-1" required />
            </div>
            <div>
              <Label>Disponibilidad</Label>
              <Select defaultValue="disponible">
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="disponible">Disponible</SelectItem>
                  <SelectItem value="ocupado">Ocupado temporalmente</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        <div className="flex gap-2">
          <Button type="submit" size="lg" className="rounded-xl" disabled={guardando}>
            {guardando ? 'Publicando...' : 'Publicar equipo'}
            {!guardando && <Check className="h-4 w-4" />}
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-xl">
            <Link href="/app/propietario/equipos">Cancelar</Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
