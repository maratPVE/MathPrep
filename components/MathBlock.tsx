import katex from 'katex';

interface Props {
  latex: string;
  display?: boolean;
  className?: string;
}

export default function MathBlock({ latex, display = false, className = '' }: Props) {
  const html = katex.renderToString(latex, {
    throwOnError: false,
    displayMode: display,
    output: 'html',
  });
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
