# ARQUITECTURA — C.E.N.T. 18 · Laboratorio de Energías Renovables

> Docs rectora del proyecto. Estado al 2026-12-09, post rediseño editorial (#12): cátedras montadas + capa visual editorial.

## 1. Qué es

SPA educativa sin backend: aprendizaje teórico-práctico para la Tecnicatura Superior en Gestión de Energías Renovables (C.E.N.T. N° 18, San Juan). Tres pilares: explorador de currícula (30 materias), cátedras experimentales con motor físico testeable, y laboratorios de tecnologías renovables, más un plan de decisión vocacional en 7 días.

## 2. Mapa de módulos

| Sección | Componente | Qué hace |
| --- | --- | --- |
| Portada | `HeroSection`, `Navbar` | entrada y navegación por anclas |
| Capa editorial | `EditorialImage` + `src/assets/images/` | ilustraciones (hero San Juan, banco FV, canal eólico/hidro Cuyo, subestación BESS) con `loading="lazy"`, caption/kicker y fallback gráfico si la imagen falla |
| Gráficas y contexto | `ChartsContextSection` | degradación FV, caída y FP, despacho, payback |
| Currícula | `CurriculumExplorer` + `data/curriculumData.ts`, `data/subjectEnrichment.ts` | 30 materias por año: programa, conceptos, fórmulas, bibliografía, actividades, autodiagnóstico, correlatividades. `labAnchor` abre la cátedra correspondiente |
| Electrotecnia | `ElectrotecniaMasterModule` | ancla `ohm`. 5 pistas: Ohm/strings, armónicos, trifásica, magnetismo, manual Tacca 2020 y examen |
| Solar FV | `SolarPvMasterModule` | ancla `pv`. 4 pistas: curva I-V (incluye `PvSolarLab`), aislada/mecánica, O&M, manual Edita y examen |
| Térmica y bioclimática | `ThermalBioclimaticLab` | ancla `thermal` |
| Eólica y minihidráulica | `WindHydroMasterModule` | ancla `wind-hydro`. 4 pistas: v³/Betz/hidro (incluye `WindHydroLab`), recurso INTI, BOS/LCOE, manuales y examen |
| Dibujo técnico | `TechnicalDrawingMasterModule` | ancla `drawing`. 4 pistas IRAM 4502–4576 |
| URE y auditoría | `EnergyAuditMasterModule` | ancla `ure-audit`. 4 pistas: cadena y matriz, FP/motores, hogar y VAN/TIR, manuales y examen |
| Central + BESS | `BessCentralLab` | ancla `bess`. Parque de referencia Caucete, 45 MW |
| Plan 7 días | `SevenDayPlanAndDecision` | cronograma diario, test diagnóstico, matriz ponderada vocacional, guía de entrevista |
| Contexto San Juan | `SanJuanContextAndSources` | radiación, recursos y fuentes locales |

`LaboratoriesSection` renderiza las siete anclas de `LabAnchor`. Ninguna ancla del explorador deja el viewport vacío. Los tokens de diseño (canvas, ink, solar, azure, nominal, alert) viven en `src/index.css`; fondo base `#FAFAF8` + paleta stone.

## 3. Motores físicos

Regla de diseño: la física vive en TS puro testeable; la UI solo presenta. Tests con `node:test` vía `tsx --test` (script `npm test`, 6 suites, 46 pruebas).

| Motor | Suite | Dominio |
| --- | --- | --- |
| `src/utils/energyPhysics.ts` | `energyPhysics.test.ts` (10) | Ohm, FV, térmica, eólica, hidro, BESS, decisión |
| `src/utils/electrotecniaEngine.ts` | `electrotecniaEngine.test.ts` (10) | armónicos, trifásica, transformadas, Kapp, Hopkinson |
| `src/utils/energyAuditEngine.ts` | `energyAuditEngine.test.ts` (6) | cadena eléctrica, FP, VFD, VAN/TIR, URE hogar |
| `src/utils/solarManualEngine.ts` | `solarManualEngine.test.ts` (5) | inclinación, radiación, aislada/híbrida, mecánica, O&M |
| `src/utils/technicalDrawingEngine.ts` | `technicalDrawingEngine.test.ts` (8) | formatos, escalas, líneas, GD&T, ajustes, IRAM |
| `src/utils/windManualEngine.ts` | `windManualEngine.test.ts` (7) | densidad, estela, Rayleigh, hogar INTI, LCOE |
| `src/utils/curriculumCharts.ts` | cubierto por `energyPhysics.test.ts` | series de las gráficas de contexto |

Datos de cátedra (programa, casos, quiz, sin el PDF): `electrotecniaBookData.ts`, `solarManualBookData.ts`, `windManualBookData.ts`, `technicalDrawingBookData.ts`, `energyAuditBookData.ts`.

## 4. Estado y persistencia

- Estado global en `App.tsx`; persistencia en `localStorage` (sin backend, sin cuentas, sin PII):
  - `cent18_explored_subjects`, `cent18_completed_days`, `cent18_checked_questions`, `cent18_decision_scores`.
- El explorador guarda pasos de actividad y autodiagnóstico (`cent18_year1_trial_steps`, `cent18_year1_selfcheck`).
- Cada examen/programa de cátedra guarda su checklist propio (Tacca, solar, viento, URE, dibujo).
- Lecturas y escrituras tolerantes a fallos (try/catch con fallback).

## 5. Datos y derechos

- El plan de estudio (material propio) vive en `public/assets/aistudio/`.
- Los manuales (Tacca 2020, Edita, INTI/BUN-CA, ANDI/BCIE, MINEM, IRAM) NO se versionan. Se citan por referencia; Tacca enlaza a la edición digital pública de LABCATYP (FIUBA) — URLs corregidas en #12 (fuera las locales rotas `/assets/aistudio/...pdf`).
- Las ilustraciones editoriales (4 JPG, ~4 MB en `src/assets/images/`) SÍ se versionan: decisión de la DH (2026-12-09). No son material de terceros: son piezas editoriales propias de la plataforma.
- Sin variables de entorno ni secretos: la plataforma no llama APIs externas.

## 6. Build y CI

- Dev: `npm run dev` (puerto 3000). Verificación: `npm run lint` (`tsc --noEmit`). Producción: `npm run build`.
- CI en GitHub Actions: job `build` (install → lint → build) y job `test` (install → `npm test`, las 6 suites). El repo no tiene lockfile: el install usa `--legacy-peer-deps`.
- `vite.config.ts` copia `src/assets` a `dist` en el build si existe (soporte de URLs raíz-relativas): cubre las ilustraciones editoriales.

## 7. Fuera de esta fase

Ocho materias siguen sin cátedra propia (alfabetización, tecnología/ambiente/sociedad, PPI, socioemocionales, biomasa, marco jurídico, ética, SySO). Biomasa es el próximo motor. No hay cuentas ni rol docente: eso es Fase 3, no este repositorio.
