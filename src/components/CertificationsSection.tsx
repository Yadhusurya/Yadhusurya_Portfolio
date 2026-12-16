import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CERTIFICATIONS,
  type CertificationCategory,
} from '../data/resumeData';
import { filterCertifications } from '../utils/portfolioLogic';

const CERT_FILTERS: { id: CertificationCategory; label: string }[] = [
  { id: 'all', label: `All (${CERTIFICATIONS.length})` },
  {
    id: 'hackathons',
    label: `Hackathons (${CERTIFICATIONS.filter((c) => c.category === 'hackathons').length})`,
  },
  {
    id: 'analytics',
    label: `Data & BI (${CERTIFICATIONS.filter((c) => c.category === 'analytics').length})`,
  },
  {
    id: 'engineering',
    label: `Programming & Cloud (${CERTIFICATIONS.filter((c) => c.category === 'engineering').length})`,
  },
];

export default function CertificationsSection() {
  const [certFilter, setCertFilter] = useState<CertificationCategory>('all');
  const [showAllCerts, setShowAllCerts] = useState(false);

  const { items: visibleCerts, totalMatching, hasMore } = filterCertifications(
    CERTIFICATIONS,
    certFilter,
    showAllCerts,
    6
  );

  const handleCertCategoryChange = (category: CertificationCategory) => {
    setCertFilter(category);
    setShowAllCerts(false);
  };

  return (
    <section
      id="certifications"
      className="relative z-10 scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
            Verified Credentials &amp; Hackathons
          </p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            CERTIFICATION<span className="text-[#EF233C]">S</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 lg:text-lg">
            {CERTIFICATIONS.length} industry certifications, workshops, and
            national hackathon credentials across Cisco Networking Academy,
            Oracle, Microsoft Learn, IIT Bombay, NIT Tiruchirappalli, Infosys
            Springboard, MATLAB, NPTEL, and MLH. Select any credential card to
            open the verified certificate in a new tab.
          </p>

          <div
            role="group"
            aria-label="Filter certifications by category"
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
          >
            {CERT_FILTERS.map((tab) => {
              const active = certFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCertCategoryChange(tab.id)}
                  className={`min-h-[46px] rounded-2xl border px-5 py-3 text-xs font-semibold transition-all duration-200 sm:text-sm whitespace-nowrap shrink-0 ${
                    active
                      ? '-translate-y-0.5 border-[#FF5266]/80 bg-gradient-to-br from-[#EF233C] to-[#D91632] text-white shadow-[0_8px_28px_rgba(239,35,60,0.48)]'
                      : 'crimson-glass border-white/12 text-zinc-300 hover:-translate-y-0.5 hover:border-[#EF233C]/55 hover:bg-[#EF233C]/12 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div
          data-testid="certifications-list"
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 lg:mt-14"
        >
          {visibleCerts.map((cert, index) => {
            const transition = {
              duration: 0.45,
              delay: Math.min(index * 0.04, 0.24),
              ease: [0.16, 1, 0.3, 1] as const,
            };

            const cardContent = (
              <>
                {/* Subtle smoked-glass top specular edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent transition-opacity duration-300 group-hover:via-[#EF233C]/65"
                />
                <div className="relative z-10 min-w-0">
                  <h3 className="font-display text-base font-bold text-white transition-colors duration-200 group-hover:text-white lg:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-400 lg:text-sm">
                    {cert.issuer}
                  </p>
                </div>

                {cert.certificateUrl && (
                  <div className="relative z-10 mt-5 flex items-center justify-end border-t border-white/[0.08] pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-300 transition-colors duration-200 group-hover:text-[#FF5266]">
                      <span>View Certificate</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                )}
              </>
            );

            if (cert.certificateUrl) {
              return (
                <motion.a
                  key={`${certFilter}-${cert.id}`}
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${cert.title} certificate from ${cert.issuer} in a new tab`}
                  data-cert-id={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={transition}
                  className="group ios-notification-glass relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] px-7 py-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#EF233C]/50 hover:shadow-[0_14px_38px_rgba(239,35,60,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF233C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]"
                >
                  {cardContent}
                </motion.a>
              );
            }

            return (
              <motion.div
                key={`${certFilter}-${cert.id}`}
                data-cert-id={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={transition}
                className="ios-notification-glass relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] px-7 py-6 text-left transition-all duration-300"
              >
                {cardContent}
              </motion.div>
            );
          })}
        </div>

        {totalMatching > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllCerts((prev) => !prev)}
              className="ios-notification-glass min-h-[46px] overflow-hidden rounded-2xl px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span className="relative z-10">
                {hasMore
                  ? `Show all ${totalMatching} certifications`
                  : 'Show fewer certifications'}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
