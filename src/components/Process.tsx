import { useLang } from '../i18n';
import { Accent, Kicker, Reveal, Title } from './ui';

export function Process() {
  const { t } = useLang();

  return (
    <section id="process" className="grid-paper py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <Kicker light>{t.process.kicker}</Kicker>
          <Title light>
            {t.process.title1} <Accent warm>{t.process.titleAccent}</Accent>
          </Title>
          <p className="mt-4 max-w-xl text-base text-ink/75 sm:text-lg">{t.process.lead}</p>
        </Reveal>

        <div className="relative mt-14">
          <div
            className="absolute inset-x-8 top-6 hidden h-[2px] bg-gradient-to-r from-teal via-flame to-gold opacity-60 xl:block"
            aria-hidden="true"
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {t.process.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80} className="relative">
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full bg-ink font-display text-sm font-bold text-cream ring-8 ring-cream">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-base">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
