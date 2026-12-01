import Link from 'next/link'
import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypeShiki from '@shikijs/rehype'
import React from 'react'

function Table({ data }) {
  let headers = data.headers.map((header, index) => (
    <th key={index}>{header}</th>
  ))
  let rows = data.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex}>{cell}</td>
      ))}
    </tr>
  ))

  return (
    <table>
      <thead>
        <tr>{headers}</tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}

function CustomLink(props) {
  let href = props.href

  if (href.startsWith('/')) {
    return (
      <Link href={href} {...props}>
        {props.children}
      </Link>
    )
  }

  if (href.startsWith('#')) {
    return <a {...props} />
  }

  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {props.children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  )
}

function RoundedImage(props) {
  return <Image alt={props.alt} className="rounded-lg" {...props} />
}

/*
 * Fenced code blocks are highlighted at build time by Shiki. Every token gets
 * both theme colors as CSS variables (--shiki-light, --shiki-dark) and
 * global.css picks one with prefers-color-scheme, so no JavaScript ships.
 * Unlabeled fences and inline code are left as plain text.
 */
const shikiOptions = {
  // GitHub's current themes; on the site's code surfaces every token is
  // 4.4:1 or better (light-mode comments are the lowest)
  themes: { light: 'github-light-default', dark: 'github-dark-default' },
  defaultColor: false,
  addLanguageClass: true,
}

function slugify(str) {
  return str
    .toString()
    .toLowerCase()
    .trim() // Remove whitespace from both ends of a string
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/&/g, '-and-') // Replace & with 'and'
    .replace(/[^\w\-]+/g, '') // Remove all non-word characters except for -
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+|-+$/g, '') // Trim - from both ends
}

function createHeading(level) {
  const Heading = ({ children }) => {
    let slug = slugify(children)
    return React.createElement(
      `h${level}`,
      { id: slug },
      [
        // Mouse-only permalink: the heading itself stays the accessible name
        React.createElement('a', {
          href: `#${slug}`,
          key: `link-${slug}`,
          className: 'anchor',
          'aria-hidden': 'true',
          tabIndex: -1,
        }),
      ],
      children
    )
  }

  Heading.displayName = `Heading${level}`

  return Heading
}

let components = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  Image: RoundedImage,
  a: CustomLink,
  Table,
}

export function CustomMDX(props) {
  return (
    <MDXRemote
      {...props}
      // Posts are first-party files in this repo, so keep JSX attribute
      // expressions like width={400}; eval, require etc. stay blocked
      options={{
        blockJS: false,
        ...props.options,
        mdxOptions: {
          ...props.options?.mdxOptions,
          rehypePlugins: [
            [rehypeShiki, shikiOptions],
            ...(props.options?.mdxOptions?.rehypePlugins || []),
          ],
        },
      }}
      components={{ ...components, ...(props.components || {}) }}
    />
  )
}
