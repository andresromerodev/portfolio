'use client'

import { useEffect, useRef, useState } from 'react'

const HOLD_MS = 2600
const SLIDE_MS = 800
const EASING = 'cubic-bezier(0.65, 0, 0.35, 1)'

const cx = (...classes) => classes.filter(Boolean).join(' ')

/** Shows one word at a time; each slides up and out as the next comes in from below. Needs three or more words. */
export function WordCarousel({ words }: { words: string[] }) {
  let [index, setIndex] = useState(0)
  let frame = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let timer = setTimeout(() => {
      let next = (index + 1) % words.length
      let widthOf = (i: number) => `${frame.current!.children[i].getBoundingClientRect().width}px`

      // Ease the width too, so the text after the carousel glides instead of jumping
      frame.current!.animate(
        { width: [widthOf(index), widthOf(next)] },
        { duration: SLIDE_MS, easing: EASING }
      )
      setIndex(next)
    }, HOLD_MS)
    return () => clearTimeout(timer)
  }, [index, words.length])

  let previous = (index + words.length - 1) % words.length

  return (
    <>
      <span className="sr-only select-none">{new Intl.ListFormat('en').format(words)}</span>
      <span ref={frame} aria-hidden="true" className="word-carousel relative inline-block">
        {words.map((word, i) => (
          <span
            key={word}
            className={cx(
              'inline-block',
              // Only the current word takes up space and gets copied; the rest wait above or below it
              i !== index && 'absolute top-[0.15em] left-0 opacity-0 select-none',
              i === previous && '-translate-y-full',
              i !== index && i !== previous && 'translate-y-full'
            )}
            style={{
              // Words going back to the bottom of the queue jump there unseen
              transition:
                i === index || i === previous
                  ? `translate ${SLIDE_MS}ms ${EASING}, opacity ${SLIDE_MS}ms ${EASING}`
                  : 'none',
            }}
          >
            {word}
          </span>
        ))}
      </span>
    </>
  )
}
