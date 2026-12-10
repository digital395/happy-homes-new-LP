type Props = { text: string; className?: string };

/** Two identical halves translated by exactly 50%, so the loop has no seam. */
export default function Marquee({ text, className = "" }: Props) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <p className="sr-only">{text}</p>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {[0, 1].map((i) => (
              <span key={i} className="whitespace-nowrap pr-[0.8em] font-bold uppercase leading-none">
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
