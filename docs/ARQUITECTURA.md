# ARQUITECTURA — C.E.N.T. 18 · Laboratorio de Energías Renovables

> Docs rectora del proyecto. Estado al 2026-12-10: Fase 3 (mesa docente en esta máquina, sin cuenta).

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
| Térmica y bioclimática | `ThermalMasterModule` | ancla `thermal`. Altitud 31,5° S, alero, UA y recta del colector. Incluye `ThermalBioclimaticLab` |
| Eólica y minihidráulica | `WindHydroMasterModule` | ancla `wind-hydro`. 4 pistas: v³/Betz/hidro (incluye `WindHydroLab`), recurso INTI, BOS/LCOE, manuales y examen |
| Dibujo técnico | `TechnicalDrawingMasterModule` | ancla `drawing`. 4 pistas IRAM 4502–4576 |
| URE y auditoría | `EnergyAuditMasterModule` | ancla `ure-audit`. 4 pistas: cadena y matriz, FP/motores, hogar y VAN/TIR, manuales y examen |
| Central + BESS | `BessMasterModule` | ancla `bess`. Banco LiFePO₄ (V·Ah·DoD) y recorte del modelo Caucete. Incluye `BessCentralLab` |
| Biomasa | `BiomassMasterModule` | ancla `biomass`. Digestor rural, PCI con humedad y C/N. Rendimientos didácticos FAO/INTA |
| Instalaciones BT | `InstallationsMasterModule` | ancla `installations`. Sección, caída (3% / 5%) y selectividad. Tabla de admisible didáctica, no la AEA oficial |
| Marco jurídico | `LegalFrameworkMasterModule` | ancla `legal`. Metas Ley 27.191 y facturación neta de la Ley 27.424 |
| Inmótica | `DomoticsMasterModule` | ancla `domotics`. Coincidencia de cargas y prioridad del excedente FV |
| Seguridad | `SafetyMasterModule` | ancla `safety`. IPER, umbral de 2 m, MBTS y LOTO |
| Prácticas | `PracticumMasterModule` | ancla `practicum`. Rúbrica PPI / PPII / PPIII, corte 7. No reemplaza el acta institucional |
| Mesa docente | `TeacherDesk` | rol local. Hasta 8 fichas numeradas, sin nombre. Visible solo si esta máquina está en «Docente» |
| Plan 7 días | `SevenDayPlanAndDecision` | cronograma diario, test diagnóstico, matriz ponderada vocacional, guía de entrevista |
| Contexto San Juan | `SanJuanContextAndSources` | radiación, recursos y fuentes locales |

`LaboratoriesSection` renderiza las trece anclas de `LabAnchor` y, arriba, el recorrido de este navegador (`CampusProgressStrip`). Ninguna ancla del explorador deja el viewport vacío. Los tokens de diseño (canvas, ink, solar, azure, nominal, alert) viven en `src/index.css`; fondo base `#FAFAF8` + paleta stone.

## 3. Motores físicos

Regla de diseño: la física y las reglas de oficio viven en TS puro testeable; la UI solo presenta. Tests con `node:test` vía `tsx --test` (script `npm test`: 16 suites).

| Motor | Suite | Dominio |
| --- | --- | --- |
| `src/utils/energyPhysics.ts` | `energyPhysics.test.ts` (10) | Ohm, FV, térmica, eólica, hidro, BESS, decisión |
| `src/utils/electrotecniaEngine.ts` | `electrotecniaEngine.test.ts` (10) | armónicos, trifásica, transformadas, Kapp, Hopkinson |
| `src/utils/energyAuditEngine.ts` | `energyAuditEngine.test.ts` (6) | cadena eléctrica, FP, VFD, VAN/TIR, URE hogar |
| `src/utils/solarManualEngine.ts` | `solarManualEngine.test.ts` (5) | inclinación, radiación, aislada/híbrida, mecánica, O&M |
| `src/utils/technicalDrawingEngine.ts` | `technicalDrawingEngine.test.ts` (8) | formatos, escalas, líneas, GD&T, ajustes, IRAM |
| `src/utils/windManualEngine.ts` | `windManualEngine.test.ts` (7) | densidad, estela, Rayleigh, hogar INTI, LCOE |
| `src/utils/biomassEngine.ts` | `biomassEngine.test.ts` | PCI con humedad, C/N, digestor rural |
| `src/utils/installationsEngine.ts` | `installationsEngine.test.ts` | sección, caída, selectividad |
| `src/utils/legalFrameworkEngine.ts` | `legalFrameworkEngine.test.ts` | metas 27.191, vía de encuadre, factura neta |
| `src/utils/domoticsEngine.ts` | `domoticsEngine.test.ts` | coincidencia horaria y relé de excedente |
| `src/utils/safetyEngine.ts` | `safetyEngine.test.ts` | IPER, altura, MBTS, LOTO |
| `src/utils/practicumEngine.ts` | `practicumEngine.test.ts` | rúbrica ponderada PPI–III |
| `src/utils/thermalCampusEngine.ts` | `thermalCampusEngine.test.ts` | altitud solar, alero, recta del colector, UA |
| `src/utils/bessCampusEngine.ts` | `bessCampusEngine.test.ts` | V·Ah·DoD, autonomía, recorte evitado |
| `src/utils/campusProgress.ts` | `campusProgress.test.ts` | recorrido local de las 13 anclas |
| `src/utils/teacherDeskEngine.ts` | `teacherDeskEngine.test.ts` | fichas de mesa, tope, texto que no es acta |
| `src/utils/curriculumCharts.ts` | cubierto por `energyPhysics.test.ts` | series de las gráficas de contexto |

Datos de cátedra (programa, casos, quiz, sin el PDF): los libros ya citados, más `thermalBookData.ts` y `bessBookData.ts`.

## 4. Estado y persistencia

- Estado global en `App.tsx`; persistencia en `localStorage` (sin backend y sin login):
  - `cent18_explored_subjects`, `cent18_completed_days`, `cent18_checked_questions`, `cent18_decision_scores`.
- El explorador guarda pasos de actividad y autodiagnóstico (`cent18_year1_trial_steps`, `cent18_year1_selfcheck`).
- Cada examen guarda su checklist (`cent18_tacca_chapters_done`, `cent18_edita_solar_chapters_done`, `cent18_wind_modules_done`, `cent18-drawing-completed-modules`, `cent18_ure_audit_modules_done`, `cent18_biomass_modules_done`, `cent18_installations_modules_done`, `cent18_legal_modules_done`, `cent18_domotics_modules_done`, `cent18_safety_modules_done`, `cent18_practicum_modules_done`, `cent18_thermal_modules_done`, `cent18_bess_modules_done`).
- El recorrido (`CampusProgressStrip`) lee esas claves. No hay cuenta: vive solo en este navegador.
- La mesa docente guarda `cent18_role` (`alumno` o `docente`) y `cent18_teacher_fichas` (como máximo 8, sin nombre ni documento). Pasar a docente no pide contraseña: cualquiera en esta máquina puede hacerlo.
- Lecturas y escrituras tolerantes a fallos (try/catch con fallback).

## 5. Datos y derechos

- El plan de estudio (material propio) vive en `public/assets/aistudio/`.
- Los manuales (Tacca 2020, Edita, INTI/BUN-CA, ANDI/BCIE, MINEM, IRAM) NO se versionan. Se citan por referencia; Tacca enlaza a la edición digital pública de LABCATYP (FIUBA) — URLs corregidas en #12 (fuera las locales rotas `/assets/aistudio/...pdf`).
- Las ilustraciones editoriales (4 JPG, ~4 MB en `src/assets/images/`) SÍ se versionan: decisión de la DH (2026-12-09). No son material de terceros: son piezas editoriales propias de la plataforma.
- Sin variables de entorno ni secretos: la plataforma no llama APIs externas.

## 6. Build y CI

- Dev: `npm run dev` (puerto 3000). Verificación: `npm run lint` (`tsc --noEmit`). Producción: `npm run build`.
- CI en GitHub Actions: job `build` (install → lint → build) y job `test` (install → `npm test`, ahora 16 suites). El comentario de `ci.yml` quedó en 15 suites / 77 tras #16; este cambio no edita el workflow. El job corre `npm test`. El repo no tiene lockfile: el install usa `--legacy-peer-deps`.
- `vite.config.ts` copia `src/assets` a `dist` en el build si existe (soporte de URLs raíz-relativas): cubre las ilustraciones editoriales.

## 7. Fuera de esta fase

Siguen sin cátedra propia, a propósito: alfabetización académica, tecnología/ambiente/sociedad, habilidades socioemocionales, ética e inglés técnico. No necesitan motor. Una cuenta de verdad (login, cohorte, acta del instituto) sigue afuera: esta mesa no la reemplaza.
