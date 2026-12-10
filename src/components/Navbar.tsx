import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CampusRole } from '../utils/teacherDeskEngine';

interface NavbarProps {
  onJumpToLab: (labId: 'pv') => void;
  role: CampusRole;
  onRoleChange: (role: CampusRole) => void;
}

export function Navbar({ onJumpToLab, role, onRoleChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#plan-estudio', label: 'Plan de Estudio' },
    { href: '#laboratorios', label: 'Laboratorios' },
    { href: '#graficas', label: 'Gráficas' },
    { href: '#itinerario', label: 'Plan 7 Días' },
    { href: '#contexto', label: 'San Juan' },
    ...(role === 'docente' ? [{ href: '#mesa', label: 'Mesa' }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#FAFAF8]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          className="font-display text-base font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded"
        >
          C.E.N.T. 18 · Renovables
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 lab-transition hover:text-stone-900 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Rol en esta máquina"
            className="flex rounded-lg border border-stone-200 bg-white p-0.5"
          >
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
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  role === id ? 'bg-stone-900 text-white' : 'text-stone-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onJumpToLab('pv')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white lab-transition hover:bg-amber-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2 cursor-pointer"
          >
            Simulador FV
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-stone-200 bg-white p-2 text-stone-700 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-stone-200 bg-[#FAFAF8] px-4 py-3 space-y-1.5"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 hover:text-stone-900"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJumpToLab('pv');
            }}
            className="w-full rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 cursor-pointer"
          >
            Simulador FV
          </button>
        </nav>
      )}
    </header>
  );
}
