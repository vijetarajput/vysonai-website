interface Props {
  src: string;
  alt: string;
  title: string;
  /** Size / layout classes of the image slot. */
  slotClassName: string;
  /** Offsets the float cycle so two images don't move in sync. */
  delay?: number;
}

/** Background object that sits beneath the text and drifts gently in place. */
export default function CursorFollowImage({ src, alt, title, slotClassName, delay = 0 }: Props) {
  return (
    <div className={`${slotClassName} relative z-0 pointer-events-none`}>
      <div className="aur-float w-full h-full" style={{ animationDelay: `${delay}s` }}>
        <img loading="lazy" decoding="async" src={src} alt={alt} title={title} className="w-full h-full object-cover rounded-full" />
      </div>
    </div>
  );
}