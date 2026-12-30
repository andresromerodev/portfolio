import { BlogPosts } from 'app/components/posts'
import { Controller } from 'app/components/controller'
import { Specialties } from 'app/components/specialties'
import { WordCarousel } from 'app/components/word-carousel'

export default function Page() {
  return (
    <section className="stagger sm:-mt-12">
      <h1 className="relative text-[clamp(2rem,10vw,9rem)]/[0.9] font-semibold tracking-[-0.055em]">
        <span
          aria-hidden="true"
          className="mb-2 block text-[0.4em] font-medium tracking-tight text-neutral-400 select-none sm:mb-5 dark:text-neutral-600"
        >
          {'</>'}
        </span>
        Andresromero.dev
        {/* Small screens: across from the </> mark. Larger screens: in the space right of the intro */}
        <Controller className="absolute -top-5 right-1 w-[1.2em] rotate-[-18deg] stroke-[7] md:top-full md:right-2 md:mt-5 md:w-44 md:stroke-[2.5] lg:w-64 lg:stroke-2" />
      </h1>
      {/* Phones get tighter spacing and type so the whole intro fits on the first screen */}
      <p className="mt-5 max-w-4xl text-[clamp(1.125rem,5.9vw,1.5rem)]/tight font-medium tracking-tight text-neutral-900 sm:mt-14 sm:text-4xl/tight md:mr-52 md:text-3xl/tight lg:mr-72 lg:text-4xl/tight xl:text-5xl/[1.1] dark:text-neutral-100">
        Hey, I’m Andrés, a <span className="costa-rica">Costa Rican</span>{' '}
        <span className="block whitespace-nowrap">
          <WordCarousel words={['Software', 'Backend', 'Frontend', 'Infrastructure', 'Platform', 'DevOps', 'Systems', 'Game Server', 'Build']} /> Engineer
        </span>{' '}
        working on online games.
      </p>
      <p className="mt-6 border-t border-neutral-200 pt-5 text-lg/7 text-neutral-600 sm:mt-20 sm:pt-7 sm:text-xl/8 lg:pr-80 dark:border-neutral-800 dark:text-neutral-400">
        <b className="font-semibold text-neutral-900 dark:text-neutral-100">My mission</b> is to help studios close the gap between the high-quality multiplayer games they want to make and the tools and systems they have today. I want them to be able to design, build, ship and run amazing games at scale, the kind people remember for years. Before games, I had a good time working on AI, IoT and cybersecurity, and now I bring all of that knowledge to help studios ship one of the highest forms of entertainment faster.
      </p>
      <Specialties />
      <h2 className="mt-24 mb-8 text-4xl/none font-semibold tracking-tighter sm:mt-36 sm:mb-12 sm:text-6xl/none lg:text-7xl/none">
        Blog Posts
      </h2>
      <BlogPosts />
    </section>
  )
}
