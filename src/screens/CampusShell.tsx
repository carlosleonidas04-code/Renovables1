import { ReactNode } from 'react';
import {
  ChartColumn,
  ClipboardCheck,
  ClipboardList,
  Compass,
  FlaskConical,
  House,
  Map as MapIcon,
  SunMedium,
} from 'lucide-react';
import { CampusRole } from '../utils/teacherDeskEngine';
import { routeHref, ScreenId } from '../utils/campusRoute';

interface NavItem {
  screen: ScreenId;
  label: string;
  icon: typeof House;
  mobile: boolean;
}

const NAV: NavItem[] = [
  { screen: 'inicio', label: 'Inicio', icon: House, mobile: true },
  { screen: 'carrera', label: 'Carrera', icon: MapIcon, mobile: true },
  { screen: 'laboratorios', label: 'Laboratorios', icon: FlaskConical, mobile: true },
  { screen: 'integrador', label: 'Integrador', icon: ClipboardCheck, mobile: true },
  { screen: 'progreso', label: 'Progreso', icon: ChartColumn, mobile: true },
  { screen: 'orientacion', label: 'Orientación', icon: Compass, mobile: false },
];

const DESK: NavItem = { screen: 'mesa', label: 'Mesa docente', icon: ClipboardList, mobile: false };

interface CampusShellProps {
  screen: ScreenId;
  role: CampusRole;
  onRoleChange: (role: CampusRole) => void;
  children: ReactNode;
}

function RoleToggle({ role, onRoleChange }: { role: CampusRole; onRoleChange: (r: CampusRole) => void }) {
  return (
    <div role="group" aria-label="Rol en esta computadora" className="flex rounded-lg border border-hairline bg-surface p-0.5">
      {(
        [
          ['alumno', 'Alumno'],
          ['docente', 'Docente'],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={role === id}
          onClick={() => onRoleChange(id)}
          className={`min-h-9 flex-1 rounded-md px-2.5 text-sm font-semibold ${
            role === id ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function CampusShell({ screen, role, onRoleChange, children }: CampusShellProps) {
  const items = role === 'docente' ? [...NAV, DESK] : NAV;
  const current = screen === 'materia' ? 'carrera' : screen;

  return (
    <div className="min-h-screen bg-canvas text-ink md:grid md:grid-cols-[248px_minmax(0,1fr)]">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-white">
        Saltar al contenido
      </a>

      <aside className="sticky top-0 hidden h-screen flex-col gap-6 border-r border-hairline bg-paper px-4 py-6 md:flex">
        <a href="#inicio" className="flex items-center gap-2.5 px-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-solar text-ink">
            <SunMedium className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-bold">Campus C.E.N.T. 18</span>
            <span className="block text-xs text-ink-muted">Energías Renovables</span>
          </span>
        </a>
        <nav aria-label="Secciones del campus" className="flex flex-col gap-1">
          {items.map((item) => {
            const Icon = item.icon;
            const on = item.screen === current;
            return (
              <a
                key={item.screen}
                href={routeHref({ screen: item.screen })}
                aria-current={on ? 'page' : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-[15px] font-semibold lab-transition ${
                  on ? 'bg-surface text-ink shadow-[inset_3px_0_0_var(--color-solar)]' : 'text-ink-muted hover:bg-surface hover:text-ink'
                }`}
              >
                <Icon className={`h-[18px] w-[18px] ${on ? 'text-solar-deep' : ''}`} aria-hidden="true" />
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="mt-auto space-y-2 px-1">
          <RoleToggle role={role} onRoleChange={onRoleChange} />
          <p className="text-xs leading-snug text-ink-muted">Todo se guarda en este navegador. No hay cuenta.</p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex items-center justify-between gap-3 border-b border-hairline bg-paper px-4 py-3 md:hidden">
          <a href="#inicio" className="flex items-center gap-2 font-display text-[15px] font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-solar">
              <SunMedium className="h-4 w-4" aria-hidden="true" />
            </span>
            C.E.N.T. 18
          </a>
          <div className="flex items-center gap-2">
            <a href="#orientacion" className="grid h-10 w-10 place-items-center rounded-lg text-ink-muted" aria-label="Orientación">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </a>
            {role === 'docente' && (
              <a href="#mesa" className="grid h-10 w-10 place-items-center rounded-lg text-ink-muted" aria-label="Mesa docente">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
              </a>
            )}
            <RoleToggle role={role} onRoleChange={onRoleChange} />
          </div>
        </header>

        <main id="contenido" className="pb-24 md:pb-10">
          {children}
        </main>
      </div>

      <nav
        aria-label="Secciones del campus"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-hairline bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        {NAV.filter((i) => i.mobile).map((item) => {
          const Icon = item.icon;
          const on = item.screen === current;
          return (
            <a
              key={item.screen}
              href={routeHref({ screen: item.screen })}
              aria-current={on ? 'page' : undefined}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${on ? 'text-solar-deep' : 'text-ink-muted'}`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}

export function ScreenHeader({ kicker, title, children }: { kicker?: string; title: string; children?: ReactNode }) {
  return (
    <header className="border-b border-hairline bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-7 md:px-8 md:py-9">
        {kicker && <p className="text-sm font-semibold text-solar-deep">{kicker}</p>}
        <h1 className="mt-1 font-display text-[32px] font-extrabold leading-[1.05] md:text-[42px]">{title}</h1>
        {children && <div className="mt-3 max-w-3xl text-[16px] leading-relaxed text-ink-muted">{children}</div>}
      </div>
    </header>
  );
}

export function Bar({ value, tone = 'solar' }: { value: number; tone?: 'solar' | 'nominal' | 'azure' }) {
  const color = tone === 'nominal' ? 'bg-nominal' : tone === 'azure' ? 'bg-azure' : 'bg-solar';
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-hairline" role="presentation">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%` }} />
    </div>
  );
}
