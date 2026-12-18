# C.E.N.T. 18 · Laboratorio de Energías Renovables

Plataforma experimental de aprendizaje teórico-práctico, simuladores físicos interactivos, gráficas técnicas y guía de decisión en 7 días para la **Tecnicatura Superior en Gestión de Energías Renovables (C.E.N.T. N° 18, San Juan, Argentina)**.

## Campus por pantallas

La app es un campus de estudio: Inicio, Carrera, Materia, Laboratorios, Integrador, Progreso, Orientación y Mesa docente, con dirección propia por hash (`#materia/electrotecnia`). Cada materia se estudia en cuatro momentos (entender, practicar, comprobar, aplicar) y su aporte alimenta el integrador del año: relevamiento energético (1°), Proyecto integrador San Juan (2°) y auditoría, operación y negocio (3°). La cursada (estado de cada materia, momentos hechos, aportes y resultados de quiz) vive en este navegador, sin cuenta.

## Contenido principal

- **Explorador de las 30 materias (1°, 2° y 3° Año)**: programa por unidades, conceptos nucleares, fórmulas aplicadas, bibliografía oficial, actividades cronometradas (30–120 min), autodiagnóstico y mapa de correlatividades. Cada materia con laboratorio abre la cátedra completa.
- **Cátedra Experimental Integral de Electrotecnia (basada en Hernán E. Tacca, 2020)**:
  - **Módulo 1**: Fundamentos CC/CA, Ley de Ohm, protecciones PIA 16 A, strings FV y bombeo 48 V.
  - **Módulo 2**: Osciloscopio de ondas no senoidales, espectro armónico (THDV/THDI, Factor K), potencias (Budeanu, Czarnecki, Fryze) y ventaja de volumen de cobre trifásico (`1/4`).
  - **Módulo 3**: Sistemas trifásicos, secuencímetro nodal (`Ej. 2.4.1`), Kennelly `Δ→Y`, medición Aaron vs Boucherot vs Buchholtz/IEEE 1459 y transformadas (Fortescue, Clarke, Park y Akagi).
  - **Módulo 4**: Magnetismo y transformadores — ensayo virtual de Kapp (vacío/cortocircuito), lazo dinámico `B–H` bajo sesgo CC, pérdidas en núcleos (`Si-Fe`, `Ferrita MnZn`, `Polvo`, `Nanocristalino`), autotransformadores y toroide de Hopkinson.
  - **Módulo 5**: Manual interactivo por capítulos (Cap. 1–7 + Apéndices A–D), 8 problemas resueltos del libro, examen integrador de 10 preguntas.
- **Cátedra de Energía Solar Fotovoltaica (manual Edita)**: curva I-V y conexión a red, sistemas aislados/híbridos y mecánica (viento, dilatación), O&M y diagnóstico de fallas, programa y examen.
- **Solar térmica y bioclimática (San Juan)**: altitud de mediodía, alero, pérdida de la envolvente y recta del colector, más el termotanque del laboratorio.
- **Central FV + BESS (45 MW, referencia Caucete)**: banco LiFePO₄ (V·Ah·DoD) y recorte del modelo de planta. El despacho horario sigue en el laboratorio de la central.
- **Recorrido**: las 13 cátedras muestran, en este navegador, cuántos bloques del programa ya se marcaron. No hay cuenta.
- **Mesa docente**: en esta máquina se puede pasar a «Docente» y cargar hasta 8 fichas de PPI–III, sin nombre. No es un login y no es el acta del instituto.
- **Cátedra de Energía Eólica y Minihidráulica (BUN-CA / INTI)**: ley del cubo y Betz, recurso y emplazamiento, subsistemas y LCOE, manuales y examen.
- **Cátedra de Dibujo Técnico (IRAM 4502–4576)**: formatos y líneas, vistas y cortes, acotación y GD&T, compendio y examen.
- **Cátedra de URE y Auditoría Energética (ANDI/BCIE y MINEM)**: cadena eléctrica y matriz argentina, factor de potencia y motores, hogar IRAM y VAN/TIR, caso y examen.
- **Biomasa**: digestor rural, PCI con humedad y relación C/N (orujo, poda, estiércol). Rendimientos didácticos, no un ensayo de sustrato.
- **Instalaciones de baja tensión**: sección, caída 3%/5% y selectividad. La tabla de corriente es didáctica; en obra manda AEA 90364.
- **Marco jurídico**: metas de la Ley 27.191 y facturación neta de la Ley 27.424 (no es canje 1:1 de kWh).
- **Inmótica**: coincidencia de cargas y prioridad del excedente fotovoltaico.
- **Seguridad**: IPER, trabajo en altura desde 2 m, frontera de muy baja tensión y LOTO.
- **Prácticas profesionalizantes**: rúbrica PPI, PPII y PPIII con corte en 7. No reemplaza el acta del instituto.
- **Plan de Decisión en 7 Días**: cronograma diario, test diagnóstico de álgebra/unidades, matriz ponderada de compatibilidad vocacional y guía de entrevista institucional al C.E.N.T. 18.

> El plan de estudio completo está en `public/assets/aistudio/Tecnicatura-en-Gesti_n-de-Energ_as-Renovables-C.E.N.T.-18-San-Juan-plan-de-estudio-robusto-y-decisi_n-en-7-d_as_e8d96197.md`.

## Bibliografía

Los manuales no se versionan en el repo (derechos). Se citan desde cada cátedra.

- Tacca, Hernán E. (2020), *Conceptos Básicos de Electrotecnia*, 236 pp. — edición digital de acceso público de la cátedra LABCATYP (FIUBA): [PDF](https://campusgrado.fi.uba.ar/pluginfile.php/134516/mod_folder/content/0/Conceptos%20B%C3%A1sicos%20de%20Electrotecnia_Tacca.pdf).
- Manual de energía solar fotovoltaica Edita (Cámara de Comercio de España).
- Guías eólicas BUN-CA e INTI.
- Manual de auditorías energéticas ANDI/BCIE/GIZ y manual docente de URE (MINEM).
- Normas IRAM de dibujo técnico (serie 4502–4576), citadas, no reproducidas.

## Stack técnico

- **Frontend**: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Motion + Lucide Icons.
- **Capa editorial**: tokens de diseño en `src/index.css` (fondo `#FAFAF8`, paleta solar/ink) + componente `EditorialImage` con ilustraciones propias versionadas en `src/assets/images/`.
- **Motores físicos y pruebas**: TypeScript puro desacoplado, 16 suites en `node:test` (`tsx --test`).
- **CI**: GitHub Actions (`.github/workflows/ci.yml`) — job `build` (type check + build de producción) y job `test` (`npm test`).

## Estructura del repositorio

```text
├── .github/workflows/ci.yml   # CI: build + npm test
├── docs/ARQUITECTURA.md       # docs rectora: mapa de módulos y decisiones
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/assets/aistudio/    # plan de estudio (md)
└── src/
    ├── App.tsx                # estado global (localStorage) y navegación
    ├── assets/images/         # ilustraciones editoriales (JPG, se versionan)
    ├── components/            # secciones, cátedras (*MasterModule) y labs/
    ├── data/                  # currícula, enriquecimiento, libros de cátedra
    └── utils/                 # motores físicos (TS puro) + tests
```

## Puesta en marcha local

```bash
# 1. Instalar dependencias (sin lockfile: si hay conflicto de peers, usar --legacy-peer-deps como en CI)
npm install --legacy-peer-deps

# 2. Iniciar servidor de desarrollo (puerto 3000)
npm run dev

# 3. Verificar tipos y compilar producción
npm run lint
npm run build

# 4. Ejecutar las 16 suites de motores
npm test
```

## Documentación

- [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md) — mapa de módulos, motores físicos, estado y decisiones de diseño.
