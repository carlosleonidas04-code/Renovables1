import { useState } from 'react';
import { SunMedium } from 'lucide-react';
import heroSolarImg from '../assets/images/san_juan_solar_hero_1796844621976.jpg';
import pvBenchImg from '../assets/images/lab_pv_inverter_bench_1796844621860.jpg';
import windHydroImg from '../assets/images/cuyo_wind_hydro_canal_1796844622578.jpg';
import bessSubstationImg from '../assets/images/bess_substation_control_1796844623438.jpg';

export type EditorialAssetKey =
  | 'san-juan-hero'
  | 'pv-bench'
  | 'wind-hydro-canal'
  | 'bess-substation';

const ASSET_MAP: Record<EditorialAssetKey, string> = {
  'san-juan-hero': heroSolarImg,
  'pv-bench': pvBenchImg,
  'wind-hydro-canal': windHydroImg,
  'bess-substation': bessSubstationImg,
};

interface EditorialImageProps {
  asset: EditorialAssetKey;
  alt: string;
  caption?: string;
  kicker?: string;
  className?: string;
  imgClassName?: string;
}

export function EditorialImage({
  asset,
  alt,
  caption,
  kicker,
  className = '',
  imgClassName = 'h-full w-full object-cover',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const src = ASSET_MAP[asset];

  return (
    <figure className={`relative overflow-hidden bg-stone-100 ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={imgClassName}
        />
      ) : (
        <div
          aria-label={alt}
          className="flex h-full min-h-[160px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-stone-100 via-amber-50/40 to-stone-200 p-6 text-center text-stone-700"
        >
          <SunMedium className="h-7 w-7 text-amber-700" aria-hidden="true" />
          <span className="font-display text-sm font-semibold text-stone-900">
            {kicker ?? 'C.E.N.T. 18 · Laboratorio Solar'}
          </span>
          <span className="max-w-xs text-xs text-stone-600">{alt}</span>
        </div>
      )}

      {(caption || kicker) && (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 via-stone-950/45 to-transparent px-4 pb-3 pt-10 text-white">
          {kicker && (
            <span className="block font-mono text-[11px] font-medium text-amber-300">
              {kicker}
            </span>
          )}
          {caption && (
            <span className="mt-0.5 block text-xs leading-snug text-stone-100">
              {caption}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
