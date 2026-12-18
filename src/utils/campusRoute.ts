// Rutas del campus por hash: #inicio, #carrera, #materia/<id>, #laboratorios/<ancla>,
// #integrador/<año>, #progreso, #orientacion, #mesa. Sin dependencias del navegador.

export type ScreenId =
  | 'inicio'
  | 'carrera'
  | 'materia'
  | 'laboratorios'
  | 'integrador'
  | 'progreso'
  | 'orientacion'
  | 'mesa';

export interface CampusRoute {
  screen: ScreenId;
  param?: string;
}

const SCREENS: ScreenId[] = ['inicio', 'carrera', 'materia', 'laboratorios', 'integrador', 'progreso', 'orientacion', 'mesa'];

// Anclas de la portada anterior: siguen funcionando si alguien las tiene guardadas.
const LEGACY: Record<string, CampusRoute> = {
  'plan-estudio': { screen: 'carrera' },
  laboratorios: { screen: 'laboratorios' },
  graficas: { screen: 'orientacion' },
  itinerario: { screen: 'orientacion' },
  contexto: { screen: 'orientacion' },
};

export function parseRoute(hash: string): CampusRoute {
  const clean = decodeURIComponent(hash.replace(/^#\/?/, '')).trim();
  if (!clean) return { screen: 'inicio' };
  const [head, ...rest] = clean.split('/');
  const param = rest.join('/').trim() || undefined;
  if ((SCREENS as string[]).includes(head)) {
    const screen = head as ScreenId;
    if (screen === 'materia' && !param) return { screen: 'carrera' };
    return param ? { screen, param } : { screen };
  }
  return LEGACY[head] ?? { screen: 'inicio' };
}

export function routeHref(route: CampusRoute): string {
  return route.param ? `#${route.screen}/${encodeURIComponent(route.param)}` : `#${route.screen}`;
}
