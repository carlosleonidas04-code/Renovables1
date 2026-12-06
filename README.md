# C.E.N.T. 18 · Laboratorio de Energías Renovables

Plataforma experimental de aprendizaje teórico-práctico, simuladores físicos interactivos, gráficas técnicas y guía de decisión en 7 días para la **Tecnicatura Superior en Gestión de Energías Renovables (C.E.N.T. N° 18, San Juan, Argentina)**.

## Contenido principal

- **Explorador de las 30 materias (1°, 2° y 3° Año)**: programa por unidades, conceptos nucleares, fórmulas aplicadas, bibliografía oficial, actividades cronometradas (30–120 min), autodiagnóstico y mapa de correlatividades.
- **Cátedra Experimental Integral de Electrotecnia (basada en Hernán E. Tacca, 2020)**:
  - **Módulo 1**: Fundamentos CC/CA, Ley de Ohm, protecciones PIA 16 A, strings FV y bombeo 48 V.
  - **Módulo 2**: Osciloscopio de ondas no senoidales, espectro armónico (THDV/THDI, Factor K), potencias (Budeanu, Czarnecki, Fryze) y ventaja de volumen de cobre trifásico (`1/4`).
  - **Módulo 3**: Sistemas trifásicos, secuencímetro nodal (`Ej. 2.4.1`), Kennelly `Δ→Y`, medición Aaron vs Boucherot vs Buchholtz/IEEE 1459 y transformadas (Fortescue, Clarke, Park y Akagi).
  - **Módulo 4**: Magnetismo y transformadores — ensayo virtual de Kapp (vacío/cortocircuito), lazo dinámico `B–H` bajo sesgo CC, pérdidas en núcleos (`Si-Fe`, `Ferrita MnZn`, `Polvo`, `Nanocristalino`), autotransformadores y toroide de Hopkinson.
  - **Módulo 5**: Manual interactivo por capítulos (Cap. 1–7 + Apéndices A–D), 8 problemas resueltos del libro, examen integrador de 10 preguntas y acceso directo al PDF completo (236 pp.).
- **Laboratorios de Tecnologías Renovables**: Dimensionador Solar FV (curva I-V, MPPT, sombreado, Ley 27.424), Solar Térmica y Bioclimática (San Juan), Eólica y Minihidráulica (Ley del cubo, Límite de Betz, turbinas), y Centrales FV + Almacenamiento BESS (45 MW).
- **Plan de Decisión en 7 Días**: cronograma diario, test diagnóstico de álgebra/unidades, matriz ponderada de compatibilidad vocacional y guía de entrevista institucional al C.E.N.T. 18.

## Stack técnico

- **Frontend**: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Motion + Lucide Icons
- **Motores físicos y pruebas**: TypeScript puro desacoplado con tests unitarios en `node:test` (`tsx --test`)

## Estructura del repositorio

```text
├── .env.example
├── .gitignore
├── README.md
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── assets/aistudio/
│       ├── Conceptos_B_sicos_de_Electrotecnia_-_Hern_n_Tacca__2020_._onceptos_B_sicos_de_Electrotecnia_e73c3b1b.pdf
│       └── Tecnicatura-en-Gesti_n-de-Energ_as-Renovables-C.E.N.T.-18-San-Juan-plan-de-estudio-robusto-y-decisi_n-en-7-d_as_e8d96197.md
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── components/
    │   ├── ChartsContextSection.tsx
    │   ├── CurriculumExplorer.tsx
    │   ├── ElectrotecniaMasterModule.tsx
    │   ├── HeroSection.tsx
    │   ├── LaboratoriesSection.tsx
    │   ├── Navbar.tsx
    │   ├── SanJuanContextAndSources.tsx
    │   ├── SevenDayPlanAndDecision.tsx
    │   ├── SubjectVisualDiagram.tsx
    │   ├── electrotecnia/
    │   │   ├── MagneticsTransformersLab.tsx
    │   │   ├── TaccaSyllabusAndExamTab.tsx
    │   │   ├── ThreePhaseTransformsLab.tsx
    │   │   └── WaveHarmonicsLab.tsx
    │   └── labs/
    │       ├── BessCentralLab.tsx
    │       ├── OhmCircuitLab.tsx
    │       ├── PvSolarLab.tsx
    │       ├── ThermalBioclimaticLab.tsx
    │       └── WindHydroLab.tsx
    ├── data/
    │   ├── curriculumData.ts
    │   ├── electrotecniaBookData.ts
    │   └── subjectEnrichment.ts
    └── utils/
        ├── curriculumCharts.ts
        ├── electrotecniaEngine.test.ts
        ├── electrotecniaEngine.ts
        ├── energyPhysics.test.ts
        └── energyPhysics.ts
```

## Puesta en marcha local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo (puerto 3000)
npm run dev

# 3. Verificar tipos y compilar producción
npm run lint
npm run build

# 4. Ejecutar pruebas unitarias de física y electrotecnia
npx tsx --test src/utils/energyPhysics.test.ts src/utils/electrotecniaEngine.test.ts
```

## Crear el repositorio Git

Una vez descargado el proyecto completo (ZIP desde AI Studio o clonando la exportación a GitHub):

```bash
git init
git add .
git commit -m "Initial commit: C.E.N.T. 18 Laboratorio de Energías Renovables"
git branch -M main
git remote add origin <URL_DE_TU_REPOSITORIO>
git push -u origin main
```
