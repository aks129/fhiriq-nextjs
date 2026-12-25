import type { MDXComponents } from 'mdx/types';
import type { ReactNode } from 'react';
import Cite from '@/components/papers/Cite';

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return '';
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => (
      <h2 id={slugify(textOf(children))} className="mt-14 scroll-mt-24 text-2xl font-medium tracking-tight text-fg">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-9 text-lg font-medium tracking-tight text-fg">{children}</h3>
    ),
    p: ({ children }) => <p className="measure mt-5 text-base leading-relaxed text-fg-2">{children}</p>,
    ul: ({ children }) => (
      <ul className="measure mt-5 list-disc space-y-2 pl-6 text-base leading-relaxed text-fg-2">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="measure mt-5 list-decimal space-y-2 pl-6 text-base leading-relaxed text-fg-2">{children}</ol>
    ),
    li: ({ children }) => <li>{children}</li>,
    a: ({ href, children }) => {
      const external = typeof href === 'string' && href.startsWith('http');
      return (
        <a
          href={href}
          className="text-fg underline decoration-line-3 underline-offset-4 hover:decoration-fg"
          {...(external ? { rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="measure mt-6 border-l border-line-3 pl-5 text-base italic leading-relaxed text-fg-2">
        {children}
      </blockquote>
    ),
    table: ({ children }) => (
      <div className="mt-6 min-w-0 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border-b border-line-2 px-3 py-2 font-medium text-fg">{children}</th>
    ),
    td: ({ children }) => (
      <td className="border-b border-line px-3 py-2 align-top text-fg-2">{children}</td>
    ),
    code: ({ children }) => (
      <code className="font-mono text-[0.9em] text-fg">{children}</code>
    ),
    pre: ({ children }) => (
      <pre className="panel mt-6 min-w-0 overflow-x-auto p-4 text-sm leading-relaxed">{children}</pre>
    ),
    Cite,
    ...components,
  };
}
