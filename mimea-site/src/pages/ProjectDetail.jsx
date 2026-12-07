import { useTranslation } from 'react-i18next';
import { Link, useParams, Navigate } from 'react-router-dom';
import { MapPin, Users, Calendar, HandCoins, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, getProject, formatCHF } from '../data/packages';
import { FundingBar } from '../components/ProjectCards';

const asArray = (value) => (Array.isArray(value) ? value : []);

const ProjectDetail = () => {
  const { t } = useTranslation();
  const { slug } = useParams();
  const project = getProject(slug);

  // Unknown slug (e.g. an old bookmarked project link) → back to the list.
  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const base = `projects.${project.slug}`;
  const components = asArray(t(`${base}.components`, { returnObjects: true }));
  const results = asArray(t(`${base}.results`, { returnObjects: true }));
  const steps = asArray(t(`${base}.method.steps`, { returnObjects: true }));
  const modules = asArray(t(`${base}.method.modules`, { returnObjects: true }));
  const others = PROJECTS.filter((p) => p.slug !== project.slug);
  const isLernfarm = project.slug === 'lernfarm';
  const budgetTotal = project.budget.reduce((sum, b) => sum + b.amount, 0);

  const facts = [
    { icon: MapPin, label: t('projectDetail.location'), value: t('projectDetail.commonLocation') },
    { icon: Users, label: t('projectDetail.targetGroup'), value: t(`${base}.targetGroup`) },
    { icon: Calendar, label: t('projectDetail.timeframe'), value: t(`${base}.timeframe`) },
    { icon: HandCoins, label: t('projectDetail.fundingNeed'), value: t(`${base}.fundingNeed`) }
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F4]">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px]">
        <div className="absolute inset-0 z-0">
          <img src={project.image} alt={t(`${base}.title`)} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C4A3B]/90 via-[#2C4A3B]/60 to-transparent"></div>
        </div>
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 text-sm font-semibold w-fit"
          >
            <ArrowLeft size={16} /> {t('projectDetail.backToProjects')}
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t(`${base}.title`)}</h1>
            <p className="text-xl text-white/90">{t(`${base}.heroSubtitle`)}</p>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facts.map((fact, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-[#F9F8F4] rounded-xl">
                <div className="w-12 h-12 bg-[#2C4A3B] rounded-full flex items-center justify-center flex-shrink-0">
                  <fact.icon className="text-white" size={22} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">{fact.label}</div>
                  <div className="text-sm font-bold text-[#2C4A3B] leading-snug">{fact.value}</div>
                </div>
              </div>
            ))}
          </div>
          {isLernfarm && (
            <div className="mt-6 max-w-2xl">
              <FundingBar />
            </div>
          )}
        </div>
      </section>

      {/* Challenge + What it does */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-4">{t(`${base}.challengeTitle`)}</h2>
            <p className="text-lg text-gray-700 leading-relaxed">{t(`${base}.challenge`)}</p>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-4">{t(`${base}.whatTitle`)}</h2>
            <p className="text-lg text-gray-700 leading-relaxed">{t(`${base}.what`)}</p>
          </div>
        </div>
      </section>

      {/* Method (Lernfarm only) */}
      {steps.length > 0 && (
        <section className="py-16 bg-[#F9F8F4]">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-8">{t(`${base}.method.title`)}</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {steps.map((s, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100">
                  <div className="text-[#D4A056] font-bold text-sm mb-1">{idx + 1}</div>
                  <h3 className="font-bold text-[#2C4A3B] text-lg mb-2">{s.title}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
            {modules.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
                <h3 className="font-bold text-[#2C4A3B] text-lg mb-4">{t(`${base}.method.modulesTitle`)}</h3>
                <ol className="divide-y divide-gray-100">
                  {modules.map((m, idx) => (
                    <li key={idx} className="flex gap-4 py-3">
                      <span className="text-[#D4A056] font-bold w-5 flex-shrink-0">{idx + 1}</span>
                      <span className="text-gray-700">{m}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Components (Wirkungen / Leistungen / Stufen) */}
      {components.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-8">{t(`${base}.componentsTitle`)}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {components.map((c, idx) => (
                <div key={idx} className="bg-[#2C4A3B] text-white p-7 rounded-2xl">
                  <h3 className="font-bold text-lg mb-3">{c.title}</h3>
                  <p className="text-white/85 text-sm leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Results */}
      {results.length > 0 && (
        <section className="py-16 bg-[#F9F8F4]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-8">{t(`${base}.resultsTitle`)}</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {results.map((result, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white p-5 rounded-xl border border-gray-100">
                  <CheckCircle className="text-[#2C4A3B] flex-shrink-0 mt-0.5" size={22} />
                  <p className="text-gray-700">{result}</p>
                </div>
              ))}
            </div>
            {!isLernfarm && (
              <div className="mt-8 bg-white border-l-4 border-[#D4A056] p-6 rounded-r-xl">
                <p className="text-gray-700 text-sm">{t('projectDetail.complementNote')}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Budget */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-6">{t('projectDetail.budgetTitle')}</h2>
          <div className="rounded-2xl border border-gray-100 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#2C4A3B] text-white text-sm">
                  <th className="px-5 py-3 font-semibold">{t('projectDetail.budgetArea')}</th>
                  <th className="px-5 py-3 font-semibold text-right">CHF</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {project.budget.map((row, idx) => (
                  <tr key={row.key} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F9F8F4]'}>
                    <td className="px-5 py-3 text-gray-700">{t(`${base}.budget.${row.key}`)}</td>
                    <td className="px-5 py-3 text-gray-700 text-right whitespace-nowrap">{formatCHF(row.amount)}</td>
                  </tr>
                ))}
                <tr className="bg-[#E9EFEA] font-bold text-[#2C4A3B]">
                  <td className="px-5 py-3">{t(`${base}.budgetTotalLabel`)}</td>
                  <td className="px-5 py-3 text-right whitespace-nowrap">{formatCHF(budgetTotal)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-4">{t(`${base}.budgetNote`)}</p>
        </div>
      </section>

      {/* Contribution tiers */}
      <section className="py-16 bg-[#F9F8F4]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-8">{t('projectDetail.tiersTitle')}</h2>
          <div className="flex flex-col divide-y divide-gray-200 bg-white rounded-2xl border border-gray-100 px-6">
            {project.tiers.map((tier) => (
              <div key={tier.key} className="grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-6 py-5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4A056]">
                    {t(`${base}.tiers.${tier.key}.label`)}
                  </div>
                  <div className="text-2xl font-bold text-[#2C4A3B]">{formatCHF(tier.amount)}</div>
                </div>
                <p className="text-gray-700 leading-relaxed">{t(`${base}.tiers.${tier.key}.text`)}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4 italic">{t('projectDetail.tiersNote')}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[#2C4A3B] to-[#1a2b23] text-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">{t('projectDetail.ctaTitle')}</h2>
          <p className="text-lg mb-8 opacity-90">{t('projectDetail.ctaText')}</p>
          <Link
            to="/support"
            className="inline-flex items-center gap-2 bg-[#D4A056] text-white px-8 py-4 rounded-lg font-bold hover:bg-opacity-90 transition-all"
          >
            {t('projectDetail.ctaButton')} <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Other projects */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#2C4A3B] mb-8">{t('projectDetail.otherProjects')}</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {others.map((other) => {
              const OtherIcon = other.icon;
              return (
                <Link
                  key={other.slug}
                  to={`/projects/${other.slug}`}
                  className="group flex items-start gap-4 bg-[#F9F8F4] p-6 rounded-2xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                  <div className="w-12 h-12 bg-[#D4A056]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <OtherIcon className="text-[#D4A056]" size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#2C4A3B] mb-1 group-hover:text-[#D4A056] transition-colors">
                      {t(`projects.${other.slug}.title`)}
                    </h3>
                    <p className="text-sm text-gray-600">{t(`projects.${other.slug}.tagline`)}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
