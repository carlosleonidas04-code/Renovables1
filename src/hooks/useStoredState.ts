import { Dispatch, SetStateAction, useEffect, useState } from 'react';

// Estado que vive en este navegador. Lectura y escritura tolerantes a fallos:
// sin localStorage la app funciona igual, solo no recuerda.
export function useStoredState<T>(
  key: string,
  initial: T,
  parse: (raw: unknown) => T = (raw) => raw as T
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return initial;
      let data: unknown = raw;
      try {
        data = JSON.parse(raw);
      } catch {
        // valores viejos guardados como texto plano (por ejemplo cent18_role)
      }
      return parse(data);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // sin espacio o sin almacenamiento: se sigue sin guardar
    }
  }, [key, value]);
  return [value, setValue];
}
