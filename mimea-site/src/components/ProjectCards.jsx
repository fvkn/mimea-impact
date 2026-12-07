import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, FIRST_YEAR, FIRST_YEAR_SHARE, formatCHF } from '../data/packages';

export const FundingBar = ({ dark = false }) => {
  const { t } = useTranslation();
  return (
    <div>
      <div className="flex justify-between items-baseline text-sm mb-2">
        <span className={`font-bold ${dark ? 'text-white' : 'text-[#2C4A3B]'}`}>
          {t('projectsPage.fundedShare', { share: FIRST_YEAR_SHARE })}
        </span>
        <span className={dark ? 'text-white/70' : 'text-gray-500'}>
          {t('projectsPage.securedOf', {
            secured: formatCHF(FIRST_YEAR.secured),
            need: formatCHF(FIRST_YEAR.need)
          })}
        </span>
      </div>
      <div className={`h-3 rounded-full overflow-hidden ${dark ? 'bg-white/15' : 'bg-[#E8E6E0]'}`}>
        <div className="h-full bg-[#D4A056] rounded-full" style={{ width: `${FIRST_YEAR_SHARE}%` }} />
      </div>
    </div>
  );
};

const amountLabel = (t, p) =>
  p.perYear ? `${formatCHF(p.amount)} ${t('projectsPage.perYear')}` : formatCHF(p.amount);

const ProjectCards = () => {
  const { t } = useTranslation();
  const [featured, ...complementary] = PROJECTS;
  const FeaturedIcon = featured.icon;
  const single = complementary.length === 1;

  return (
    <div className="flex flex-col gap-8">
      {/* Main project */}
      <Link
        to={`/projects/${featured.slug}`}
        className="group grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100"
      >
        <div className="relative h-64 lg:h-auto overflow-hidden">
          <img
            src={featured.image}
            alt={t(`projects.${featured.slug}.title`)}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <span className="absolute top-4 left-4 bg-[#D4A056] text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
            {t('projectsPage.featuredLabel')}
          </span>
        </div>
        <div className="p-8 md:p-10 flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#D4A056]/15 rounded-2xl flex items-center justify-center">
              <FeaturedIcon className="text-[#D4A056]" size={24} />
            </div>
            <span className="text-sm font-bold text-[#D4A056]">
              {formatCHF(featured.amount)} · {t('projectsPage.overThreeYears')}
            </span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-3 group-hover:text-[#D4A056] transition-colors">
            {t(`projects.${featured.slug}.title`)}
          </h3>
          <p className="text-gray-600 mb-6 leading-relaxed">{t(`projects.${featured.slug}.tagline`)}</p>
          <div className="mb-6">
            <FundingBar />
          </div>
          <span className="flex items-center gap-2 text-[#2C4A3B] font-bold group-hover:text-[#D4A056] transition-colors mt-auto">
            {t('projectsPage.learnMore')}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </Link>

      {/* Complementary projects */}
      <div>
        <div className="mb-5">
          <h3 className="text-xl font-bold text-[#2C4A3B]">{t('projectsPage.complementaryTitle')}</h3>
          <p className="text-gray-600 text-sm mt-1">{t('projectsPage.complementaryText')}</p>
        </div>
        <div className={`grid gap-6 ${single ? '' : 'md:grid-cols-2'}`}>
          {complementary.map((p) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className={`group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 flex flex-col ${single ? 'md:flex-row' : ''}`}
              >
                <div className={`relative h-48 overflow-hidden flex-shrink-0 ${single ? 'md:h-auto md:w-2/5 md:min-h-[240px]' : ''}`}>
                  <img
                    src={p.image}
                    alt={t(`projects.${p.slug}.title`)}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C4A3B]/70 to-transparent"></div>
                  <span className="absolute bottom-4 right-4 text-sm font-bold text-white bg-[#D4A056] px-3 py-1 rounded-full">
                    {amountLabel(t, p)}
                  </span>
                </div>
                <div className={`p-6 flex flex-col flex-1 ${single ? 'md:p-8' : ''}`}>
                  <div className="flex items-start gap-3 mb-2">
                    <Icon className="text-[#D4A056] flex-shrink-0 mt-1" size={20} />
                    <h4 className="text-lg font-bold text-[#2C4A3B] group-hover:text-[#D4A056] transition-colors">
                      {t(`projects.${p.slug}.title`)}
                    </h4>
                  </div>
                  <p className="text-gray-600 text-sm mb-5 flex-1">{t(`projects.${p.slug}.tagline`)}</p>
                  <span className="flex items-center gap-2 text-[#2C4A3B] font-bold text-sm group-hover:text-[#D4A056] transition-colors mt-auto">
                    {t('projectsPage.learnMore')}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectCards;
