# C.E.N.T. 18 · Laboratorio de Energías Renovables

Plataforma experimental de aprendizaje teórico-práctico, simuladores físicos interactivos, gráficas técnicas y guía de decisión en 7 días para la **Tecnicatura Superior en Gestión de Energías Renovables (C.E.N.T. N° 18, San Juan, Argentina)**.

## Contenido principal

- **Explorador de las 30 materias (1°, 2° y 3° Año)**: programa por unidades, conceptos nucleares, fórmulas aplicadas, bibliografía oficial, actividades cronometradas (30–120 min), autodiagnóstico y mapa de correlatividades.
- **Cátedra Experimental Integral de Electrotecnia (basada en Hernán E. Tacca, 2020)**:
  - **Módulo 1**: Fundamentos CC/CA, Ley de Ohm, protecciones PIA 16 A, strings FV y bombeo 48 V.
  - **Módulo 2**: Osciloscopio de ondas no senoidales, espectro armónico (THDV/THDI, Factor K), potencias (Budeanu, Czarnecki, Fryze) y ventaja de volumen de cobre trifásico (`1/4`).
  - **Módulo 3**: Sistemas trifásicos, secuencímetro nodal (`Ej. 2.4.1`), Kennelly `Δ→Y`, medición Aaron vs Boucherot vs Buchholtz/IEEE 1459 y transformadas (Fortescue, Clarke, Park y Akagi).
  - **Módulo 4**: Magnetismo y transformadores — ensayo virtual de Kapp (vacío/cortocircuito), lazo dinámico `B–H` bajo sesgo CC, pérdidas en núcleos (`Si-Fe`, `Ferrita MnZn`, `Polvo`, `Nanocristalino`), autotransformadores y toroide de Hopkinson.
  - **Módulo 5**: Manual interactivo por capítulos (Cap. 1–7 + Apéndices A–D), 8 problemas resueltos del libro, examen integrador de 10 preguntas.
- **Laboratorios de Tecnologías Renovables**: Dimensionador Solar FV (curva I-V, MPPT, sombreado, Ley 27.424), Solar Térmica y Bioclimática (San Juan), Eólica y Minihidráulica (Ley del cubo, Límite de Betz, turbinas), y Centrales FV + Almacenamiento BESS (45 MW).
- **Plan de Decisión en 7 Días**: cronograma diario, test diagnóstico de álgebra/unidades, matriz ponderada de compatibilidad vocacional y guía de entrevista institucional al C.E.N.T. 18.

> El plan de estudio completo está en `public/assets/aistudio/Tecnicatura-en-Gesti_n-de-Energ_as-Renovables-C.E.N.T.-18-San-Juan-plan-de-estudio-robusto-y-decisi_n-en-7-d_as_e8d96197.md`.

## Bibliografía

- Tacca, Hernán E. (2020), *Conceptos Básicos de Electrotecnia*, 236 pp. — edición digital de acceso público de la cátedra LABCATYP (FIUBA): [PDF](https://campusgrado.fi.uba.ar/pluginfile.php/134516/mod_folder/content/0/Conceptos%20B%C3%A1sicos%20de%20Electrotecnia_Tacca.pdf).

## Stack técnico

- **Frontend**: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Motion + Lucide Icons.
- **Motores físicos y pruebas**: TypeScript puro desacoplado, tests unitarios en `node:test` (`tsx --test`).
- **CI**: GitHub Actions (`.github/workflows/ci.yml`) — job `build` (type check + build de producción) y job `test` (suites de física y electrotecnia).

## Estructura del repositorio

```text
├── .github/workflows/ci.yml   # CI: build + tests
├── docs/ARQUITECTURA.md       # docs rectora: mapa de módulos y decisiones
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/assets/aistudio/    # plan de estudio (md)
└── src/
    ├── App.tsx                # estado global (localStorage) y navegación
    ├── components/            # secciones + electrotecnia/ + labs/
    ├── data/                  # currícula, enriquecimiento, libro de electrotecnia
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

# 4. Ejecutar pruebas unitarias de física y electrotecnia
npm test
```

## Documentación

- [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md) — mapa de módulos, motores físicos, estado y decisiones de diseño.
