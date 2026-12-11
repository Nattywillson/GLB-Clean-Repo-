import { Fragment, useEffect, useRef, useState, type ElementType } from "react";

interface RevealTextProps {
  text: string;
  className?: string;
  as?: ElementType;
  /** Extra delay in ms before the first word rises. */
  delay?: number;
}

/**
 * Splits a plain-text heading into words and lets them rise into place as the
 * heading enters the viewport — an editorial line reveal. Intentionally takes a
 * string (not nodes) so it stays predictable; JSX headings keep their markup.
 */
export default function RevealText({ text, className = "", as: Tag = "span", delay = 0 }: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const words = text.split(/\s+/).filter(Boolean);

  return (
    <Tag ref={ref} className={`rt ${visible ? "is-visible" : ""} ${className}`}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="rt-word">
            <span className="rt-word-inner" style={{ transitionDelay: `${delay + index * 45}ms` }}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
