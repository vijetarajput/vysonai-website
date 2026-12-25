type Props = { text: string; className?: string };

/** Splits text into masked words so GSAP can slide each word up from below its line. */
export default function SplitText({ text, className = '' }: Props) {
  const words = text.split(' ');
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="sw" aria-hidden="true">
          <span data-split>{w}{i < words.length - 1 ? '\u00A0' : ''}</span>
        </span>
      ))}
    </span>
  );
}