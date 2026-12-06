# ARQUITECTURA — C.E.N.T. 18 · Laboratorio de Energías Renovables

> Docs rectora del proyecto (Iteración 1, R3). Estado al 2026-12-06, main post-R2.

## 1. Qué es

SPA educativa sin backend: aprendizaje teórico-práctico para la Tecnicatura Superior en Gestión de Energías Renovables (C.E.N.T. N° 18, San Juan). Tres pilares: explorador de currícula (30 materias), cátedra integral de electrotecnia (5 módulos, base Tacca 2020) y laboratorios de tecnologías renovables, más un plan de decisión vocacional en 7 días.

## 2. Mapa de módulos

| Sección | Componente | Qué hace |
| --- | --- | --- |
| Portada | `HeroSection`, `Navbar` | entrada y navegación por anclas |
| Gráficas y contexto | `ChartsContextSection` | visualizaciones de contexto energético |
| Currícula | `CurriculumExplorer` + `data/curriculumData.ts`, `data/subjectEnrichment.ts` | 30 materias por año: programa, conceptos, fórmulas, bibliografía, actividades, autodiagnóstico, correlatividades |
| Electrotecnia | `ElectrotecniaMasterModule` + `electrotecnia/*` | M1 fundamentos (Ohm, PIA, strings FV, bombeo 48 V), M2 ondas/armónicos, M3 trifásica y transformadas, M4 magnetismo y transformadores, M5 manual por capítulos + examen (Tacca 2020) |
| Labs renovables | `LaboratoriesSection` + `labs/*` | Ohm (circuito CC), Solar FV (I-V, MPPT, sombreado, Ley 27.424), Eólica/Minihidráulica (cubo, Betz), Térmica/Bioclimática (San Juan), BESS central (45 MW) |
| Plan 7 días | `SevenDayPlanAndDecision` | cronograma diario, test diagnóstico, matriz ponderada vocacional, guía de entrevista |
| Contexto San Juan | `SanJuanContextAndSources` | radiación, recursos y fuentes locales |

## 3. Motores físicos

- `src/utils/energyPhysics.ts` + `energyPhysics.test.ts`: física de energías renovables (FV, eólica, hidráulica, almacenamiento), TS puro desacoplado de React.
- `src/utils/electrotecniaEngine.ts` + `electrotecniaEngine.test.ts`: cálculos de electrotecnia (circuitos, armónicos, potencias, transformadores).
- Regla de diseño: la física vive en TS puro testeable; la UI solo presenta. Tests con `node:test` vía `tsx --test` (script `npm test`).

## 4. Estado y persistencia

- Estado global en `App.tsx`; persistencia en `localStorage` (sin backend, sin cuentas, sin PII):
  - `cent18_explored_subjects`, `cent18_completed_days`, `cent18_checked_questions`, `cent18_decision_scores`.
- Lecturas y escrituras tolerantes a fallos (try/catch con fallback).

## 5. Datos y derechos

- El plan de estudio (material propio) vive en `public/assets/aistudio/`.
- El libro de Tacca (2020) NO está en el repo (derechos de autor): se referencia con enlace a la edición digital pública de la cátedra LABCATYP (FIUBA), ver README §Bibliografía.
- Sin variables de entorno ni secretos: la plataforma no llama APIs externas.

## 6. Build y CI

- Dev: `npm run dev` (puerto 3000). Verificación: `npm run lint` (tsc --noEmit). Producción: `npm run build` (vite build).
- CI en GitHub Actions: job `build` (install → lint → build) y job `test` (install → las 2 suites). El repo no tiene lockfile (export inicial de AI Studio): el install usa `--legacy-peer-deps`.
- `vite.config.ts` copia `src/assets` a `dist` en el build si existe (soporte de URLs raiz-relativas).
