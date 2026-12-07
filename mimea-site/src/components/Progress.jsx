import { useTranslation } from 'react-i18next';
import {
  Landmark,
  Sprout,
  Fence,
  Trees,
  GraduationCap,
  Hammer,
  HandCoins,
  CalendarClock
} from 'lucide-react';
import { FIRST_YEAR, FIRST_YEAR_SHARE, formatCHF } from '../data/packages';

const PARAMS = { secured: formatCHF(FIRST_YEAR.secured), share: FIRST_YEAR_SHARE };

// status: done | ongoing | upcoming. Labels and dates are translated in `progressSection.items`.
const MILESTONES = [
  { key: 'founding', icon: Landmark, status: 'done' },
  { key: 'sowing', icon: Sprout, status: 'done' },
  { key: 'land', icon: Fence, status: 'done' },
  { key: 'planting', icon: Trees, status: 'done' },
  { key: 'training', icon: GraduationCap, status: 'done' },
  { key: 'buildout', icon: Hammer, status: 'ongoing' },
  { key: 'funding', icon: HandCoins, status: 'done' },
  { key: 'harvest', icon: CalendarClock, status: 'upcoming' }
];

const Progress = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 px-6 bg-[#F9F8F4]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#D4A056] text-sm font-semibold uppercase tracking-wider">
            {t('progressSection.kicker')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2C4A3B] mt-3 mb-4">
            {t('progressSection.title')}
          </h2>
          <div className="w-20 h-1 bg-[#D4A056] mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">{t('progressSection.lead')}</p>
        </div>

        <ol className="relative border-l-2 border-[#D4A056]/40 ml-4 md:ml-8 space-y-10">
          {MILESTONES.map(({ key, icon, status }) => {
            const Icon = icon;
            return (
            <li key={key} className="pl-8 md:pl-12 relative">
              <span
                className={`absolute -left-[22px] md:-left-[26px] top-0 w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-md border-4 ${
                  status === 'done'
                    ? 'bg-[#2C4A3B] text-white border-[#F9F8F4]'
                    : status === 'ongoing'
                      ? 'bg-[#D4A056] text-white border-[#F9F8F4]'
                      : 'bg-white text-[#D4A056] border-dashed border-[#D4A056]/60'
                }`}
              >
                <Icon size={18} />
              </span>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-[#D4A056]">
                  {t(`progressSection.items.${key}.date`)}
                </span>
                {status !== 'done' && (
                  <span className="text-[10px] uppercase tracking-wider bg-[#D4A056]/15 text-[#D4A056] px-2 py-0.5 rounded-full font-semibold">
                    {t(`progressSection.${status}`)}
                  </span>
                )}
              </div>
              <h3 className="text-lg md:text-xl font-bold text-[#2C4A3B] mt-1">
                {t(`progressSection.items.${key}.title`, PARAMS)}
              </h3>
              <p className="text-gray-600 mt-1 leading-relaxed">{t(`progressSection.items.${key}.text`, PARAMS)}</p>
            </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Progress;
