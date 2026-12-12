import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/resumeData';
import { buildGmailComposeUrl } from '../utils/portfolioLogic';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const gmailComposeUrl = buildGmailComposeUrl(PROFILE.email);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback gracefully when clipboard permissions are restricted
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2000);
  };

  return (
    <section id="contact" className="relative z-10 scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
            Get in Touch
          </p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            CONTAC<span className="text-[#EF233C]">T</span>
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-base leading-relaxed text-zinc-400 lg:text-lg">
            Actively seeking full-time roles and internships in Data Analytics,
            Business Intelligence, UI/UX Design, and Computer Science Engineering.
          </p>
        </motion.div>

        <div className="mx-auto mt-12 max-w-4xl space-y-5 lg:mt-14">
          {/* Direct Quick-Connect Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
          >
            <div className="ios-notification-glass overflow-hidden rounded-[28px] px-6 py-5 transition-all duration-300 hover:-translate-y-0.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="ios-gloss-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] text-[#FF4D63]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-400">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      className="mt-0.5 block truncate font-mono text-base font-semibold text-white transition-colors hover:text-[#FF5266]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="ios-gloss-chevron inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-[#EF233C]/60 hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="ios-notification-glass overflow-hidden rounded-[28px] px-6 py-5 transition-all duration-300 hover:-translate-y-0.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="ios-gloss-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] text-[#FF4D63]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-400">
                      Direct Email
                    </p>
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block truncate text-base font-semibold text-white transition-colors hover:text-[#FF5266]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="ios-gloss-chevron inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-300 transition-colors hover:border-[#EF233C]/60 hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Smoked-Black Glossy Glass Connect Bar: LinkedIn, GitHub & Via Email */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="ios-notification-glass-active overflow-hidden rounded-[28px] px-6 py-6 sm:px-8 sm:py-7"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#EF233C]/45 to-transparent"
            />
            <div className="relative z-10 flex flex-col items-center justify-between gap-5 sm:flex-row">
              <div className="flex items-center gap-5 text-sm font-medium text-zinc-300 sm:text-base">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-zinc-500">
                  ·
                </span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-white"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ios-gloss-icon inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-[15px] px-7 py-3 text-base font-semibold text-[#FF4D63] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EF233C]/55 hover:text-[#FF6B7F] hover:shadow-[0_14px_30px_-8px_rgba(239,35,60,0.35)] sm:w-auto"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Via Email</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
