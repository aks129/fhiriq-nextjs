/** Numbered citation, linking to the matching item in the paper's source list. */
export default function Cite({ n }: { n: number }) {
  return (
    <sup>
      <a href={`#source-${n}`} className="text-fg-2 no-underline hover:text-fg">
        [{n}]
      </a>
    </sup>
  );
}
