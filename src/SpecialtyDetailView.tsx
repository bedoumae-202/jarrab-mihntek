import React from 'react';
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  Compass,
  Lightbulb,
  MapPin,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react';
import type { Specialty } from './data';
import { SpecialtyIcon } from './SpecialtyIcon';
import { specialtyDetails } from './specialtyDetails';

type Lang = 'ar' | 'en' | 'fr';

type Props = {
  s: Specialty;
  lang: Lang;
  onBack: () => void;
  onBook: (specialtyId: string) => void;
  onPickOther: (s: Specialty) => void;
  others: Specialty[];
  labels: {
    browse: string;
    book: string;
    work: string;
    skills: string;
    places: string;
    goal: string;
    experiences: string;
    empty: string;
  };
};

const L: Record<
  Lang,
  {
    eyebrow: string;
    overview: string;
    whyMatters: string;
    funFact: string;
    dayInLife: string;
    tools: string;
    careerPaths: string;
    fitTitle: string;
    exploreMore: string;
    note: string;
    pending: string;
    ctaTitle: string;
    ctaSub: string;
  }
> = {
  ar: {
    eyebrow: 'دليل استكشاف المهنة',
    overview: 'ما هي هذه المهنة حقًا؟',
    whyMatters: 'لماذا هذا المجال مهم الآن؟',
    funFact: 'معلومة مثيرة قد تفاجئك!',
    dayInLife: 'يوم في حياة المحترف',
    tools: 'الأدوات والبرامج الأكثر استخدامًا',
    careerPaths: 'المسارات والوظائف المستقبلية',
    fitTitle: 'هل قد يناسبك هذا التخصص؟',
    exploreMore: 'استكشف تخصصات أخرى',
    note: 'هذه المعلومات إرشادية لمساعدتك على فهم طبيعة المهنة قبل اختيارك. لا تغني عن التجربة الميدانية المؤطرة.',
    pending: 'تظهر عروض التجارب العملية بعد نشر المؤسسات لها واعتمادها من الإدارة.',
    ctaTitle: 'لا تكتفِ بالقراءة — جرّب بنفسك!',
    ctaSub: 'احجز تجربة تطبيقية مؤطرة في هذا التخصص واكتشف بيئة العمل الحقيقية عن قرب.',
  },
  en: {
    eyebrow: 'CAREER DISCOVERY GUIDE',
    overview: 'What is this profession really about?',
    whyMatters: 'Why it matters right now',
    funFact: 'Did you know?',
    dayInLife: 'A day in the life',
    tools: 'Real-world tools & technologies',
    careerPaths: 'Possible career paths',
    fitTitle: 'This path might excite you if…',
    exploreMore: 'Explore other specialties',
    note: 'Informational career guidance to help you explore before choosing — best paired with real supervised experience.',
    pending: 'Experience listings appear after institutions publish and administrators approve them.',
    ctaTitle: 'Don’t just read about it — experience it!',
    ctaSub: 'Request a supervised practical session in this specialty and discover the real workplace up close.',
  },
  fr: {
    eyebrow: 'GUIDE DE DÉCOUVERTE MÉTIER',
    overview: 'En quoi consiste vraiment ce métier ?',
    whyMatters: 'Pourquoi ce domaine compte aujourd’hui',
    funFact: 'Le saviez-vous ?',
    dayInLife: 'Une journée type',
    tools: 'Outils et technologies utilisés',
    careerPaths: 'Débouchés et métiers possibles',
    fitTitle: 'Ce parcours pourrait vous plaire si…',
    exploreMore: 'Explorer d’autres spécialités',
    note: 'Informations indicatives pour découvrir le métier avant de choisir — idéalement complétées par une immersion encadrée.',
    pending: 'Les expériences apparaissent après publication par les institutions et validation administrative.',
    ctaTitle: 'Ne vous contentez pas de lire — vivez-le !',
    ctaSub: 'Réservez une immersion encadrée dans cette spécialité pour découvrir le terrain en vrai.',
  },
};

export function SpecialtyDetailView({ s, lang, onBack, onBook, onPickOther, others, labels }: Props) {
  const rich = specialtyDetails[s.id];
  const t = L[lang];

  if (!rich) return null;

  return (
    <main className="page-wrap spec-detail-page">
      <button className="backlink" onClick={onBack}>
        ← {labels.browse}
      </button>

      {/* Rich Editorial Split Hero with Profession Photo */}
      <section className="spec-hero-rich" style={{ '--accent': s.color } as React.CSSProperties}>
        <div className="spec-hero-copy">
          <div className="spec-hero-top">
            <span className="spec-mini-badge">
              <SpecialtyIcon id={s.id} color={s.color} size={34} variant="compact" />
            </span>
            <span className="eyebrow">{t.eyebrow}</span>
          </div>
          <h1>{s[lang]}</h1>
          <p className="spec-tagline">{rich.tagline[lang]}</p>
          <div className="spec-hero-actions">
            <button className="btn" onClick={() => onBook(s.id)}>
              {labels.book}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        <div className="spec-hero-media">
          <img
            src={rich.image}
            alt={s[lang]}
            className={rich.isIllustration ? 'is-illustration' : 'is-photo'}
          />
          <div className="spec-media-badge">
            <SpecialtyIcon id={s.id} color={s.color} size={46} variant="compact" />
          </div>
        </div>
      </section>

      {/* Fascinating Insight Highlight */}
      <section className="spec-funfact" style={{ '--accent': s.color } as React.CSSProperties}>
        <div className="spec-funfact-icon">
          <Sparkles size={22} />
        </div>
        <div>
          <strong>{t.funFact}</strong>
          <p>{rich.funFact[lang]}</p>
        </div>
      </section>

      {/* Overview + Why It Matters */}
      <section className="spec-section-grid">
        <article className="spec-card">
          <h2>
            <Compass size={20} />
            {t.overview}
          </h2>
          <p>{rich.overview[lang]}</p>
        </article>
        <article className="spec-card spec-card-tint" style={{ '--accent': s.color } as React.CSSProperties}>
          <h2>
            <Lightbulb size={20} />
            {t.whyMatters}
          </h2>
          <p>{rich.whyMatters[lang]}</p>
          <div className="spec-env-inline">
            <MapPin size={16} />
            <span>{rich.environment[lang]}</span>
          </div>
        </article>
      </section>

      {/* Day in the Life Timeline */}
      <section className="spec-block" style={{ '--accent': s.color } as React.CSSProperties}>
        <h2 className="spec-block-title">
          <Clock size={21} />
          {t.dayInLife}
        </h2>
        <div className="spec-timeline">
          {rich.dayInLife[lang].map((step, i) => (
            <article className="spec-timeline-step" key={i}>
              <span className="spec-time-pill">{step.time}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Responsibilities, Skills, Tools */}
      <section className="spec-section-grid spec-triple-side">
        <article className="spec-card">
          <h2>
            <BriefcaseBusiness size={20} />
            {labels.work}
          </h2>
          <ul className="spec-check-list">
            {rich.responsibilities[lang].map((item) => (
              <li key={item}>
                <CheckCircle2 size={17} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <div className="spec-stack">
          <article className="spec-card">
            <h2>
              <Target size={20} />
              {labels.skills}
            </h2>
            <div className="chips">
              {rich.skills[lang].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>

          <article className="spec-card">
            <h2>
              <Wrench size={20} />
              {t.tools}
            </h2>
            <div className="chips chips-dark">
              {rich.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Career Paths + Learning Objectives */}
      <section className="spec-section-grid">
        <article className="spec-card spec-paths-card" style={{ '--accent': s.color } as React.CSSProperties}>
          <h2>
            <BriefcaseBusiness size={20} />
            {t.careerPaths}
          </h2>
          <div className="spec-path-grid">
            {rich.careerPaths[lang].map((role, i) => (
              <div className="spec-path-item" key={role}>
                <b>0{i + 1}</b>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="spec-card">
          <h2>
            <Sparkles size={20} />
            {labels.goal}
          </h2>
          <ul className="spec-check-list">
            {rich.objectives[lang].map((obj) => (
              <li key={obj}>
                <CheckCircle2 size={17} />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* Is This Right For You? */}
      <section className="spec-fit-band" style={{ '--accent': s.color } as React.CSSProperties}>
        <h2>{t.fitTitle}</h2>
        <div className="spec-fit-grid">
          {rich.fitChecks[lang].map((txt) => (
            <div key={txt} className="spec-fit-item">
              <CheckCircle2 size={20} />
              <p>{txt}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Practical Experiences Status + Booking CTA */}
      <section className="spec-cta-card">
        <div>
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaSub}</p>
          <small className="spec-note">{t.pending}</small>
        </div>
        <button className="btn light" onClick={() => onBook(s.id)}>
          {labels.book}
          <ArrowRight size={17} />
        </button>
      </section>

      <p className="spec-disclaimer">{t.note}</p>

      {/* Quick switch to other specialties */}
      <section className="spec-more">
        <h3>{t.exploreMore}</h3>
        <div className="spec-more-grid">
          {others.slice(0, 4).map((o) => (
            <button key={o.id} className="spec-more-chip" onClick={() => onPickOther(o)} type="button">
              <SpecialtyIcon id={o.id} color={o.color} size={30} variant="compact" />
              <span>{o[lang]}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
