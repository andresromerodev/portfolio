// Outline icons on a 24×24 grid, drawn in the current text color like the controller
const specialties = [
  {
    name: 'DevOps',
    icon: <path d="M12 12C10 9.3 8.3 8 6.5 8a4 4 0 0 0 0 8C8.3 16 10 14.7 12 12s3.7-4 5.5-4a4 4 0 0 1 0 8c-1.8 0-3.5-1.3-5.5-4Z" />,
  },
  {
    name: 'Live Services',
    icon: (
      <>
        <circle cx="12" cy="12" r="1.5" />
        <path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
      </>
    ),
  },
  {
    name: 'Web Tools',
    icon: (
      <>
        <rect x="3" y="4.5" width="18" height="15" rx="2" />
        <path d="M3 9h18M10 12l-2.25 2.25L10 16.5M14 12l2.25 2.25L14 16.5" />
      </>
    ),
  },
  {
    name: 'Build Engineering',
    icon: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9ZM4 7.5l8 4.5 8-4.5M12 12v9" />,
  },
  {
    name: 'Game Client & Server Engineering',
    icon: (
      <path d="M7 7h10a4.5 4.5 0 0 1 4.4 5.4l-.7 3.6a2.2 2.2 0 0 1-4 .8L15.5 15h-7l-1.2 1.8a2.2 2.2 0 0 1-4-.8l-.7-3.6A4.5 4.5 0 0 1 7 7ZM8 9.7v2.6M6.7 11h2.6M15 11h.01M17.5 11h.01" />
    ),
  },
  {
    name: 'AI Integrations',
    icon: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="10" y="10" width="4" height="4" rx=".5" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
      </>
    ),
  },
  {
    name: 'Online Services & Multiplayer',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z" />
      </>
    ),
  },
  {
    name: 'Observability & Monitoring',
    icon: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  },
]

export function Specialties() {
  return (
    <div className="mt-10 sm:mt-14">
      <h2 className="text-lg/7 font-semibold text-neutral-900 sm:text-xl/8 dark:text-neutral-100">
        What I specialize in
      </h2>
      {/* Wide screens: columns as wide as their longest label, spread across the page */}
      <ul className="mt-5 grid gap-x-8 gap-y-4 text-base/6 text-neutral-600 sm:mt-6 sm:grid-cols-2 sm:gap-y-5 xl:grid-cols-[repeat(4,auto)] xl:justify-between dark:text-neutral-400">
        {specialties.map(({ name, icon }) => (
          <li key={name} className="flex items-center gap-3">
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 text-neutral-900 dark:text-neutral-100"
            >
              {icon}
            </svg>
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}
