'use client';

import { useCallback, useEffect, useState } from 'react';

const KEY = 'alquimove_favoritos';

export function useFavoritos() {
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setFavoritos(JSON.parse(raw));
    } catch {
      /* noop */
    }
    setListo(true);
  }, []);

  const guardar = useCallback((arr: string[]) => {
    localStorage.setItem(KEY, JSON.stringify(arr));
    setFavoritos(arr);
  }, []);

  const esFavorito = useCallback(
    (id: string) => favoritos.includes(id),
    [favoritos],
  );

  const toggle = useCallback(
    (id: string) => {
      setFavoritos((prev) => {
        const next = prev.includes(id)
          ? prev.filter((x) => x !== id)
          : [...prev, id];
        localStorage.setItem(KEY, JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  return { favoritos, esFavorito, toggle, guardar, listoes: listo };
}
