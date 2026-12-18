import { LabAnchor } from '../data/curriculumData';
import { BessMasterModule } from './bess/BessMasterModule';
import { BiomassMasterModule } from './biomass/BiomassMasterModule';
import { CampusProgressStrip } from './campus/CampusProgressStrip';
import { ElectrotecniaMasterModule } from './ElectrotecniaMasterModule';
import { EnergyAuditMasterModule } from './EnergyAuditMasterModule';
import { DomoticsMasterModule } from './domotics/DomoticsMasterModule';
import { InstallationsMasterModule } from './installations/InstallationsMasterModule';
import { LegalFrameworkMasterModule } from './legal/LegalFrameworkMasterModule';
import { PracticumMasterModule } from './practicum/PracticumMasterModule';
import { SafetyMasterModule } from './safety/SafetyMasterModule';
import { SolarPvMasterModule } from './SolarPvMasterModule';
import { TechnicalDrawingMasterModule } from './TechnicalDrawingMasterModule';
import { WindHydroMasterModule } from './WindHydroMasterModule';
import { ThermalMasterModule } from './thermal/ThermalMasterModule';

interface LaboratoriesSectionProps {
  activeLab: LabAnchor;
  onSelectLab: (lab: LabAnchor) => void;
}

export const LAB_TABS: { id: LabAnchor; label: string; yearNote: string }[] = [
  { id: 'ohm', label: '1. Electrotecnia Integral (Tacca)', yearNote: '1° Año · 5 módulos' },
  { id: 'pv', label: '2. Solar FV Integral (Edita)', yearNote: '2° Año · 4 módulos' },
  { id: 'thermal', label: '3. Solar Térmica y Bioclimática', yearNote: '1°/3° Año' },
  { id: 'wind-hydro', label: '4. Eólica y Minihidráulica', yearNote: '2° Año · 4 módulos' },
  { id: 'drawing', label: '5. Dibujo Técnico IRAM', yearNote: '2° Año · 4 módulos' },
  { id: 'ure-audit', label: '6. URE y Auditoría Energética', yearNote: '3° Año · 4 módulos' },
  { id: 'bess', label: '7. Central 45 MW + BESS', yearNote: '3° Año' },
  { id: 'biomass', label: '8. Biomasa y biogás', yearNote: '2° Año · Cuyo' },
  { id: 'installations', label: '9. Instalaciones BT', yearNote: '1° Año · AEA' },
  { id: 'legal', label: '10. Marco jurídico', yearNote: '3° Año · 27.191 / 27.424' },
  { id: 'domotics', label: '11. Inmótica', yearNote: '3° Año' },
  { id: 'safety', label: '12. Seguridad e IPER', yearNote: '3° Año' },
  { id: 'practicum', label: '13. Prácticas PPI–III', yearNote: 'Rúbrica · corte 7' },
];

export function LabViewport({ activeLab }: { activeLab: LabAnchor }) {
  switch (activeLab) {
    case 'ohm':
      return <ElectrotecniaMasterModule />;
    case 'pv':
      return <SolarPvMasterModule />;
    case 'thermal':
      return <ThermalMasterModule />;
    case 'wind-hydro':
      return <WindHydroMasterModule />;
    case 'drawing':
      return <TechnicalDrawingMasterModule />;
    case 'ure-audit':
      return <EnergyAuditMasterModule />;
    case 'bess':
      return <BessMasterModule />;
    case 'biomass':
      return <BiomassMasterModule />;
    case 'installations':
      return <InstallationsMasterModule />;
    case 'legal':
      return <LegalFrameworkMasterModule />;
    case 'domotics':
      return <DomoticsMasterModule />;
    case 'safety':
      return <SafetyMasterModule />;
    case 'practicum':
      return <PracticumMasterModule />;
    default: {
      const _exhaustive: never = activeLab;
      return _exhaustive;
    }
  }
}

export function LaboratoriesSection({
  activeLab,
  onSelectLab,
}: LaboratoriesSectionProps) {
  return (
    <section
      id="laboratorios"
      className="border-b border-stone-200 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-stone-500">
              Aprendizaje experimental interactivo · De la física base a la central eléctrica
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl [text-wrap:balance]">
              Laboratorios de Simulación Física y Cálculo Real
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
              Modificá variables reales, observá los flujos animados y comprobá las ecuaciones que
              vas a estudiar en los 3 años de la tecnicatura. Cada ancla del plan de estudio abre
              la cátedra completa.
            </p>
          </div>
          <span className="font-mono text-xs text-stone-500 tabular-nums shrink-0">
            13 cátedras experimentales activas
          </span>
        </div>

        <CampusProgressStrip activeLab={activeLab} onSelectLab={onSelectLab} />

        {/* Clean segmented laboratory selector bar (balanced 4+3 wrap, zero truncation) */}
        <div
          role="tablist"
          aria-label="Selección de laboratorio experimental"
          className="mt-6 flex flex-wrap gap-1.5 border-y border-stone-200 bg-[#FAFAF8] p-1.5 rounded-xl"
        >
          {LAB_TABS.map((tab) => {
            const isActive = activeLab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectLab(tab.id)}
                className={`flex-1 basis-[250px] rounded-lg px-3.5 py-2 text-left lab-transition cursor-pointer border ${
                  isActive
                    ? 'border-amber-600/40 bg-white text-stone-900 shadow-xs'
                    : 'border-transparent text-stone-600 hover:bg-white/70 hover:text-stone-900'
                }`}
              >
                <span className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span>{tab.label}</span>
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="block font-mono text-[10.5px] text-stone-500 tabular-nums">
                  {tab.yearNote}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <LabViewport activeLab={activeLab} />
        </div>
      </div>
    </section>
  );
}
