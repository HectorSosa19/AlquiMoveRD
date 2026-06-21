'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Galeria({ imagenes }: { imagenes: string[] }) {
  const [activa, setActiva] = useState(0);
  const total = imagenes.length;

  const ir = (dir: number) => {
    setActiva((p) => (p + dir + total) % total);
  };

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
        <img
          key={activa}
          src={imagenes[activa]}
          alt={`Foto ${activa + 1}`}
          className="h-full w-full animate-fade-in object-cover"
        />
        {total > 1 && (
          <>
            <button
              aria-label="Anterior"
              onClick={() => ir(-1)}
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full glass text-foreground transition-transform hover:scale-110"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Siguiente"
              onClick={() => ir(1)}
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full glass text-foreground transition-transform hover:scale-110"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
        <div className="absolute bottom-3 right-3 rounded-full bg-foreground/60 px-2.5 py-1 text-xs font-medium text-background backdrop-blur">
          {activa + 1} / {total}
        </div>
      </div>
      {total > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {imagenes.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiva(i)}
              className={cn(
                'aspect-square overflow-hidden rounded-xl border-2 transition-all duration-200',
                i === activa ? 'border-primary' : 'border-transparent opacity-70 hover:scale-105 hover:opacity-100',
              )}
            >
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
