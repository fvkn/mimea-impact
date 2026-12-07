import { useTranslation } from 'react-i18next';
import { LERNFARM_YEARS, formatCHF } from '../data/packages';
import ProjectCards from '../components/ProjectCards';

const asArray = (value) => (Array.isArray(value) ? value : []);

const Projects = () => {
  const { t } = useTranslation();
  const povertyStats = asArray(t('projectsPage.povertyStats', { returnObjects: true }));
  const partners = asArray(t('projectsPage.partners', { returnObjects: true }));

  return (
    <div className="min-h-screen bg-[#F9F8F4]">
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-[#2C4A3B] to-[#1a2b23]">
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <span className="text-[#D4A056] text-sm font-semibold uppercase tracking-wider">
            {t('projectsPage.programLabel')}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">{t('projectsPage.title')}</h1>
          <p className="text-xl text-white/90">{t('projectsPage.lead')}</p>
        </div>
      </section>

      {/* Intro + context */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-lg text-gray-700 leading-relaxed text-center">{t('projectsPage.intro')}</p>
          <div className="grid sm:grid-cols-3 gap-4 mt-10">
            {povertyStats.map((s, idx) => (
              <div key={idx} className="bg-[#E9EFEA] rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-[#2C4A3B] mb-2">{s.value}</div>
                <div className="text-xs uppercase tracking-wider text-gray-600 font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4 text-center">{t('projectsPage.povertyNote')}</p>
        </div>
      </section>

      {/* Projects */}
      <section className="py-16 bg-[#F9F8F4]">
        <div className="max-w-7xl mx-auto px-6">
          <ProjectCards />
        </div>
      </section>

      {/* Funding over three years */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-3">{t('projectsPage.yearsTitle')}</h2>
          <p className="text-gray-600 mb-6">{t('projectsPage.yearsText')}</p>
          <div className="rounded-2xl border border-gray-100 overflow-x-auto">
            <table className="w-full text-left min-w-[520px]">
              <thead>
                <tr className="bg-[#2C4A3B] text-white text-sm">
                  <th className="px-5 py-3 font-semibold">{t('projectsPage.colYear')}</th>
                  <th className="px-5 py-3 font-semibold">{t('projectsPage.colFocus')}</th>
                  <th className="px-5 py-3 font-semibold text-right">{t('projectsPage.colNeed')}</th>
                  <th className="px-5 py-3 font-semibold text-right">{t('projectsPage.colStatus')}</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {LERNFARM_YEARS.map((row, idx) => (
                  <tr key={row.year} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F9F8F4]'}>
                    <td className="px-5 py-3 font-bold text-[#2C4A3B]">{row.year}</td>
                    <td className="px-5 py-3 text-gray-700">{t(`projectsPage.focus${row.year}`)}</td>
                    <td className="px-5 py-3 text-gray-700 text-right whitespace-nowrap">{formatCHF(row.need)}</td>
                    <td className="px-5 py-3 text-right whitespace-nowrap">
                      {row.secured > 0 ? (
                        <span className="font-semibold text-[#2C4A3B]">
                          {t('projectsPage.statusSecured', { amount: formatCHF(row.secured) })}
                        </span>
                      ) : (
                        <span className="text-gray-500">{t('projectsPage.statusOpen')}</span>
                      )}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#E9EFEA] font-bold text-[#2C4A3B]">
                  <td className="px-5 py-3" colSpan={2}>{t('projectsPage.total')}</td>
                  <td className="px-5 py-3 text-right whitespace-nowrap">
                    {formatCHF(LERNFARM_YEARS.reduce((sum, r) => sum + r.need, 0))}
                  </td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-4">{t('projectsPage.selfSustaining')}</p>
        </div>
      </section>

      {/* Who carries the project */}
      <section className="py-16 bg-[#F9F8F4]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-8 text-center">{t('projectsPage.partnersTitle')}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {partners.map((p, idx) => (
              <div key={idx} className="bg-white p-7 rounded-2xl border-t-4 border-[#D4A056] shadow-sm">
                <h3 className="font-bold text-[#2C4A3B] text-lg mb-2">{p.name}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
