import { LabAnchor } from '../data/curriculumData';
import { ElectrotecniaMasterModule } from './ElectrotecniaMasterModule';
import { EnergyAuditMasterModule } from './EnergyAuditMasterModule';
import { SolarPvMasterModule } from './SolarPvMasterModule';
import { TechnicalDrawingMasterModule } from './TechnicalDrawingMasterModule';
import { WindHydroMasterModule } from './WindHydroMasterModule';
import { BessCentralLab } from './labs/BessCentralLab';
import { ThermalBioclimaticLab } from './labs/ThermalBioclimaticLab';

interface LaboratoriesSectionProps {
  activeLab: LabAnchor;
  onSelectLab: (lab: LabAnchor) => void;
}

const LAB_TABS: { id: LabAnchor; label: string; yearNote: string }[] = [
  { id: 'ohm', label: '1. Electrotecnia Integral (Tacca)', yearNote: '1° Año · 5 módulos' },
  { id: 'pv', label: '2. Solar FV Integral (Edita)', yearNote: '2° Año · 4 módulos' },
  { id: 'thermal', label: '3. Solar Térmica y Bioclimática', yearNote: '1°/3° Año' },
  { id: 'wind-hydro', label: '4. Eólica y Minihidráulica', yearNote: '2° Año · 4 módulos' },
  { id: 'drawing', label: '5. Dibujo Técnico IRAM', yearNote: '2° Año · 4 módulos' },
  { id: 'ure-audit', label: '6. URE y Auditoría Energética', yearNote: '3° Año · 4 módulos' },
  { id: 'bess', label: '7. Central 45 MW + BESS', yearNote: '3° Año' },
];

function LabViewport({ activeLab }: { activeLab: LabAnchor }) {
  switch (activeLab) {
    case 'ohm':
      return <ElectrotecniaMasterModule />;
    case 'pv':
      return <SolarPvMasterModule />;
    case 'thermal':
      return <ThermalBioclimaticLab />;
    case 'wind-hydro':
      return <WindHydroMasterModule />;
    case 'drawing':
      return <TechnicalDrawingMasterModule />;
    case 'ure-audit':
      return <EnergyAuditMasterModule />;
    case 'bess':
      return <BessCentralLab />;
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
      className="border-b border-slate-200 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Aprendizaje experimental interactivo · De la física base a la central eléctrica
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Laboratorios de Simulación Física y Cálculo Real
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Modificá variables reales, observá los flujos animados y comprobá las ecuaciones que
              vas a estudiar en los 3 años de la tecnicatura. Cada ancla del plan de estudio abre
              la cátedra completa, no un panel vacío.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Selección de laboratorio experimental"
          className="mt-6 flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1.5"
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
                className={`flex-1 min-w-[165px] rounded-lg px-3.5 py-2 text-left transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                }`}
              >
                <span className="block text-xs font-bold">{tab.label}</span>
                <span className="block font-mono text-[10.5px] text-slate-500">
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
