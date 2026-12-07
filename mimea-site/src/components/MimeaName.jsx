import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Apple, HandHelping, Leaf, ArrowRight } from 'lucide-react';

const PILLAR_ICONS = [Apple, HandHelping, Leaf];

const asArray = (value) => (Array.isArray(value) ? value : []);

// `full` shows the long explanation (About page); the compact version links there.
const MimeaName = ({ full = false }) => {
  const { t } = useTranslation();
  const pillars = asArray(t('mimeaName.pillars', { returnObjects: true }));

  return (
    <section className={`py-20 px-6 ${full ? 'bg-[#F9F8F4]' : 'bg-white'}`}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-[#D4A056] text-sm font-semibold uppercase tracking-wider">
            {t('mimeaName.kicker')}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2C4A3B] mt-3 mb-4">{t('mimeaName.title')}</h2>
          <div className="w-20 h-1 bg-[#D4A056] mx-auto rounded-full mb-6"></div>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">{t('mimeaName.text1')}</p>
        </div>

        {full && (
          <div className="max-w-3xl mx-auto flex flex-col gap-5 text-gray-700 leading-relaxed mb-12">
            <p>{t('mimeaName.text2')}</p>
            <p>{t('mimeaName.text3')}</p>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((p, idx) => {
            const Icon = PILLAR_ICONS[idx] || Leaf;
            return (
              <div key={idx} className="text-center p-7 rounded-2xl bg-gradient-to-br from-[#F9F8F4] to-white border border-[#2C4A3B]/5">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-[#2C4A3B] text-white rounded-full mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-[#2C4A3B] text-lg mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{p.text}</p>
              </div>
            );
          })}
        </div>

        {!full && (
          <div className="text-center mt-10">
            <Link to="/about" className="inline-flex items-center gap-2 text-[#2C4A3B] font-bold hover:text-[#D4A056] transition-colors">
              {t('mimeaName.more')} <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default MimeaName;
