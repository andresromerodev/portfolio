import { ArrowIcon } from 'app/components/arrow-icon'

export const metadata = {
  title: 'Elsewhere',
  description: 'A tech talk, a podcast and a directory profile of Andrés Romero.',
}

const mediaClass =
  'aspect-video w-full rounded-xl bg-neutral-100 dark:bg-neutral-900'

const items = [
  {
    label: 'Tech talk',
    title: 'The Backbone of Gaming: Intro to Backend Game Development',
    description:
      'What sits behind an online game: player accounts, parties, matchmaking and dedicated game servers. In Spanish.',
    href: 'https://youtu.be/V_97ofdqBDg?t=2517',
    cta: 'Watch on YouTube',
    media: (
      <iframe
        className={mediaClass}
        src="https://www.youtube-nocookie.com/embed/V_97ofdqBDg?start=2517"
        title="The Backbone of Gaming: Intro to Backend Game Development, on YouTube"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        loading="lazy"
      />
    ),
  },
  {
    label: 'Podcast',
    title: 'AI for Entrepreneurs',
    description:
      'An episode of Un Podcast para Emprendedores about AI and what every business in Costa Rica should know before using it. In Spanish.',
    href: 'https://open.spotify.com/episode/7nQwKU2InhsukzWvar0kYp',
    cta: 'Listen on Spotify',
    media: (
      <iframe
        className={mediaClass}
        src="https://open.spotify.com/embed/episode/7nQwKU2InhsukzWvar0kYp/video?utm_source=generator"
        title="AI for Entrepreneurs, on Spotify"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    ),
  },
  {
    label: 'Directory',
    title: 'Juegos de Costa Rica',
    description:
      'An archive of the games made in Costa Rica and the people behind them. In a country of five million people, it lists 10 of us with an international career in games, and I’m the only one on the backend and infrastructure side.',
    href: 'https://juegosdecostarica.com/#personas/andres-romero',
    cta: 'See my profile',
    media: (
      <a
        href="https://juegosdecostarica.com/#personas/andres-romero"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative self-start overflow-hidden rounded-xl"
      >
        {/* Screenshots of the site's own light and dark themes, matched to the visitor's */}
        <picture>
          <source media="(prefers-color-scheme: dark)" srcSet="/images/juegos-de-costa-rica-dark.webp" />
          <img
            className={mediaClass}
            src="/images/juegos-de-costa-rica-light.webp"
            width={1600}
            height={900}
            alt="Juegos de Costa Rica home page"
            loading="lazy"
          />
        </picture>
        {/* Plays the part of the video players' play button; the dimming lifts on hover */}
        <span className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors duration-200 group-hover:bg-black/15">
          <span className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-base font-medium text-neutral-900 sm:px-6 sm:py-3 sm:text-lg">
            Visit site
            <ArrowIcon
              size={10}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
            <span className="sr-only"> (opens in new tab)</span>
          </span>
        </span>
      </a>
    ),
  },
]

export default function ElsewherePage() {
  return (
    <section className="stagger">
      <h1 className="mb-12 text-[clamp(2rem,10vw,9rem)]/[0.9] font-semibold tracking-[-0.055em] sm:mb-20">
        Elsewhere
      </h1>
      {items.map(({ label, title, description, href, cta, media }) => (
        <article
          key={href}
          className="grid gap-8 border-t border-neutral-200 py-10 sm:py-14 lg:grid-cols-[2fr_3fr] lg:gap-16 dark:border-neutral-800"
        >
          <div>
            <p className="mb-4 font-mono text-xs text-neutral-500 uppercase sm:text-sm dark:text-neutral-400">
              {label}
            </p>
            <h2 className="mb-4 text-2xl/tight font-medium tracking-tight sm:text-3xl/tight lg:text-4xl/tight">
              {title}
            </h2>
            <p className="mb-6 text-lg/7 text-neutral-600 sm:text-xl/8 dark:text-neutral-400">
              {description}
            </p>
            <a
              className="link group inline-flex items-center gap-2 text-lg"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cta}
              <ArrowIcon
                size={10}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
          {media}
        </article>
      ))}
    </section>
  )
}
