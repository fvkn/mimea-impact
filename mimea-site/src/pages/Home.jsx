import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Map,
  Sprout,
  ArrowRight,
  Shield,
  FileText,
  Users,
  GraduationCap,
  HandCoins,
  ChevronDown,
  Instagram
} from 'lucide-react';
import { FIRST_YEAR, FIRST_YEAR_SHARE, formatCHF } from '../data/packages';
import Progress from '../components/Progress';
import Reels from '../components/Reels';
import MimeaName from '../components/MimeaName';
import ProjectCards from '../components/ProjectCards';

const DONORS = [
  'FAIRster Foundation',
  'Staub Kaiser Stiftung',
  'Stiftung Nau Mai',
  'Stiftung Katharina und Tyge Clemmensen'
];

const INSTAGRAM_URL = 'https://www.instagram.com/mimea_impact/';

const Home = () => {
  const { t } = useTranslation();
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.observe-fade');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToStats = () => {
    statsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-bounce-slow {
          animation: bounce 2s ease-in-out infinite;
        }
        .observe-fade {
          opacity: 0;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-mimea.jpg"
            alt="Vuka Mama Farm, Kaloleni, Kenya"
            className="w-full h-full object-cover"
            style={{ objectPosition: '50% 38%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C4A3B]/80 via-[#2C4A3B]/50 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 mt-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl text-white font-bold leading-tight mb-6 animate-fade-in-up">
              {t('hero.title')}
            </h1>
            <p className="text-white/90 text-lg md:text-xl mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/projects" className="bg-[#D4A056] text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 hover:shadow-xl transition-all transform hover:scale-105">
                {t('hero.cta1')} <ArrowRight size={18} />
              </Link>
              <Link to="/support" className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-[#2C4A3B] transition-all text-center transform hover:scale-105">
                {t('hero.cta2')}
              </Link>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white/80 text-white px-6 py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-[#2C4A3B] transition-all transform hover:scale-105"
                aria-label="Instagram @mimea_impact"
              >
                <Instagram size={18} />
                @mimea_impact
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToStats}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/80 hover:text-white transition-colors cursor-pointer z-10 animate-bounce-slow"
          aria-label="Scroll to content"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm font-medium">Scroll</span>
            <ChevronDown size={32} />
          </div>
        </button>
      </section>

      {/* THE NAME */}
      <div ref={statsRef}>
        <MimeaName />
      </div>

      {/* IMPACT STATS */}
      <section className="py-20 px-6 bg-[#F9F8F4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-2xl md:text-3xl font-bold text-[#2C4A3B] mb-10">{t('stats.title')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Map />,           value: t('stats.acresValue'),    label: t('stats.acres') },
              { icon: <Sprout />,        value: "2'000",                  label: t('stats.seedlings') },
              { icon: <HandCoins />,     value: formatCHF(FIRST_YEAR.secured), label: t('stats.funded', { share: FIRST_YEAR_SHARE }) },
              { icon: <GraduationCap />, value: t('stats.trainingValue'), label: t('stats.training') }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="observe-fade text-center p-8 rounded-2xl bg-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-[#2C4A3B]/5"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E8E6E0] text-[#2C4A3B] rounded-full mb-4">
                  {React.cloneElement(stat.icon, { size: 28 })}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-[#2C4A3B] mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRESS TIMELINE — real milestones on the ground */}
      <Progress />

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 observe-fade">
            <span className="text-[#D4A056] text-sm font-semibold uppercase tracking-wider">{t('projectsPage.programLabel')}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C4A3B] mt-3 mb-4">{t('projectsPage.title')}</h2>
            <div className="w-20 h-1 bg-[#D4A056] mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">{t('projectsPage.lead')}</p>
          </div>

          <ProjectCards />
        </div>
      </section>

      {/* REELS — live from the field, lifts to Instagram */}
      <Reels />

      {/* TRUST SIGNALS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 observe-fade">
            <h2 className="text-3xl font-bold text-[#2C4A3B] mb-4">{t('trust.title')}</h2>
            <div className="w-20 h-1 bg-[#D4A056] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="observe-fade flex items-start gap-4 p-8 bg-gradient-to-br from-white to-[#F9F8F4] rounded-2xl hover:shadow-xl transition-all duration-300 border border-[#2C4A3B]/5 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-gradient-to-br from-[#D4A056] to-[#c4904a] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                <Shield className="text-white" size={26} />
              </div>
              <div>
                <h3 className="font-bold text-[#2C4A3B] mb-2 text-lg">{t('trust.nonprofit')}</h3>
              </div>
            </div>

            <div className="observe-fade flex items-start gap-4 p-8 bg-gradient-to-br from-white to-[#F9F8F4] rounded-2xl hover:shadow-xl transition-all duration-300 border border-[#2C4A3B]/5 transform hover:-translate-y-1" style={{ animationDelay: '0.1s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-[#D4A056] to-[#c4904a] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                <FileText className="text-white" size={26} />
              </div>
              <div>
                <h3 className="font-bold text-[#2C4A3B] mb-2 text-lg">{t('trust.transparency')}</h3>
              </div>
            </div>

            <div className="observe-fade flex items-start gap-4 p-8 bg-gradient-to-br from-white to-[#F9F8F4] rounded-2xl hover:shadow-xl transition-all duration-300 border border-[#2C4A3B]/5 transform hover:-translate-y-1" style={{ animationDelay: '0.2s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-[#D4A056] to-[#c4904a] rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                <Users className="text-white" size={26} />
              </div>
              <div>
                <h3 className="font-bold text-[#2C4A3B] mb-2 text-lg">{t('about.value2')}</h3>
              </div>
            </div>
          </div>

          {/* Donors (ordered by size of commitment) + local partner */}
          <div className="text-center observe-fade">
            <p className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-8">{t('trust.donors')}</p>
            <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-5 mb-12">
              {DONORS.map((name) => (
                <span key={name} className="text-lg font-bold text-[#2C4A3B]">{name}</span>
              ))}
            </div>
            <p className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-3">{t('trust.implementation')}</p>
            <p className="text-lg font-bold text-[#2C4A3B]">Vuka Mama Initiative</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
