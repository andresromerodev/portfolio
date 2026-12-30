// One half of the shell, traced from the banner; the other half is its mirror image
const half = [
  // Outer edge: top center, shoulder, grip, then back to the center underneath
  'M0-75C-18-77-36-80-51-84C-57-86-58-94-76-94.5L-122-95C-134-95-132-90-139-79C-143-72-146-67-152-67C-163-67-170-60-176-50C-187-31-190-10-192 15C-194 40-196 60-197 90C-198 130-196 166-172 168C-146 170-128 152-114 126C-101 102-92 84-75 75C-52 63-26 58 0 58',
  // Lower rim
  'M0 50C-30 50-54 56-75 66C-90 74-98 88-106 111',
  // Face panel
  'M-125-72C-122-78-116-80-106-80C-94-80-84-80-75-71C-59-54-51-24-51 6C-51 24-51 36-62 42C-72 47-80 50-88 57C-102 68-110 82-116 97C-140 88-156 62-166 34C-174 12-180-10-176-28C-172-46-163-56-150-59C-138-62-128-64-125-72Z',
]

export function Controller({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-200 -98 400 269"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {half.map((d) => (
        <g key={d}>
          <path d={d} />
          <path d={d} transform="scale(-1 1)" />
        </g>
      ))}
      <g transform="translate(-114 -7)">
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            d="M-7.5-38.3V-7.5H-38.3A39 39 0 0 1-7.5-38.3Z"
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
      <g transform="translate(114 -9)">
        <circle cy="-24" r="12" />
        <circle cx="24" r="12" />
        <circle cy="24" r="12" />
        <circle cx="-24" r="12" />
      </g>
      <ellipse cy="-30" rx="12.5" ry="4.5" />
      <circle r="9.5" />
      <ellipse cy="30" rx="12.5" ry="4.5" />
    </svg>
  )
}
