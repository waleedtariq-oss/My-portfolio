import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import type { CtaContent, IconName, InfoCard, PageIntro } from '@/types/content';

function classes(...values: Array<string | false | undefined>): string {
  return values.filter(Boolean).join(' ');
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={classes('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}>{children}</div>;
}

type ButtonVariant = 'primary' | 'secondary' | 'inverse' | 'onDark';
type ButtonSize = 'sm' | 'md' | 'lg';

const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-navy text-white hover:bg-navy/90 focus-visible:ring-green focus-visible:ring-offset-white',
  secondary:
    'border border-navy bg-white text-navy hover:bg-light focus-visible:ring-green focus-visible:ring-offset-white',
  inverse:
    'bg-white text-navy hover:bg-light focus-visible:ring-green focus-visible:ring-offset-navy',
  onDark:
    'border border-white/50 bg-transparent text-white hover:bg-white/10 focus-visible:ring-green focus-visible:ring-offset-navy',
};

const buttonSizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 py-2 text-sm',
  md: 'min-h-11 px-5 py-2.5 text-sm',
  lg: 'min-h-12 px-6 py-3 text-base',
};

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return classes(
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
    buttonVariantClasses[variant],
    buttonSizeClasses[size],
    className,
  );
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
  external = false,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}) {
  const styles = buttonStyles({ variant, size, className });
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={styles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={styles}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}: ComponentPropsWithoutRef<'button'> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  headingId?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={classes('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow ? (
        <p
          className={classes(
            'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy',
            align === 'center' && 'justify-center',
          )}
        >
          <span aria-hidden="true" className="h-1.5 w-6 rounded-full bg-green" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={headingId}
        className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-ink sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export function Badge({
  children,
  tone = 'accent',
  className,
}: {
  children: ReactNode;
  tone?: 'accent' | 'navy' | 'outline';
  className?: string;
}) {
  const toneClasses = {
    accent: 'bg-accent text-navy',
    navy: 'bg-navy text-white',
    outline: 'border border-accent bg-white text-navy',
  }[tone];
  return (
    <span
      className={classes(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        toneClasses,
        className,
      )}
    >
      {children}
    </span>
  );
}

const iconPaths: Record<IconName, ReactNode> = {
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.7 2.6 4 6 4 9s-1.3 6.4-4 9c-2.7-2.6-4-6-4-9s1.3-6.4 4-9Z" />
    </>
  ),
  package: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5.8M17 14.2c2.3.6 4 2.7 4 5.3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.6 2.9 8.2 7 10 4.1-1.8 7-5.4 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  document: (
    <>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M10 12h5M10 16h5" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chat: (
    <path d="M4 5h16v11H9l-5 4V5Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M6.5 3h3l1.5 4-2 1.5a13 13 0 0 0 6.5 6.5l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.7 19.5 4.5 13.3 4.5 5c0-1.1.9-2 2-2Z" />
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  'arrow-right': <path d="M5 12h14M13 6l6 6-6 6" />,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={classes('h-5 w-5 shrink-0', className)}
    >
      {iconPaths[name]}
    </svg>
  );
}

export function FeatureCard({ item, className }: { item: InfoCard; className?: string }) {
  return (
    <article className={classes('rounded-2xl border border-light bg-white p-6 shadow-card', className)}>
      {item.icon ? (
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-navy">
          <Icon name={item.icon} />
        </span>
      ) : null}
      <h3 className="mt-4 text-lg font-semibold text-navy">{item.title}</h3>
      <p className="mt-2 text-sm leading-7 text-ink">{item.description}</p>
    </article>
  );
}

export function PageHero({ eyebrow, title, description }: PageIntro) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden border-b border-light bg-light">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-accent/70 blur-2xl"
      />
      <Container className="relative py-14 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy">
            <span aria-hidden="true" className="h-1.5 w-6 rounded-full bg-green" />
            {eyebrow}
          </p>
          <h1
            id="page-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:text-5xl"
          >
            {title}
          </h1>
          <p className="mt-5 text-base leading-8 text-ink sm:text-lg">{description}</p>
        </div>
      </Container>
    </section>
  );
}

export function CallToActionBand({ content, headingId = 'cta-title' }: { content: CtaContent; headingId?: string }) {
  return (
    <section aria-labelledby={headingId} className="bg-navy py-16 text-white sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
          <div>
            {content.eyebrow ? (
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                <span aria-hidden="true" className="h-1.5 w-6 rounded-full bg-accent" />
                {content.eyebrow}
              </p>
            ) : null}
            <h2 id={headingId} className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {content.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/85">{content.description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink href={content.primaryCta.href} variant="inverse" size="lg">
              {content.primaryCta.label}
            </ButtonLink>
            {content.secondaryCta ? (
              <ButtonLink href={content.secondaryCta.href} variant="onDark" size="lg">
                {content.secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
