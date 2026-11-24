import { useId } from "react";

export function Sidenote({ children }: { children: React.ReactNode }) {
  const id = useId();
  return (
    <span className="tufte-note-wrap">
      <input
        id={id}
        type="checkbox"
        className="tufte-margin-toggle"
        aria-label="Toggle sidenote"
      />
      <label htmlFor={id} className="tufte-sidenote-ref" />
      <span className="tufte-sidenote">{children}</span>
    </span>
  );
}

export function MarginNote({ children }: { children: React.ReactNode }) {
  const id = useId();
  return (
    <span className="tufte-note-wrap">
      <input
        id={id}
        type="checkbox"
        className="tufte-margin-toggle"
        aria-label="Toggle margin note"
      />
      <label htmlFor={id} className="tufte-margin-ref">
        &#8853;
      </label>
      <span className="tufte-marginnote">{children}</span>
    </span>
  );
}

export function NewThought({ children }: { children: React.ReactNode }) {
  return <span className="tufte-newthought">{children}</span>;
}

export function Epigraph({
  children,
  cite,
}: {
  children: React.ReactNode;
  cite?: string;
}) {
  return (
    <div className="tufte-epigraph">
      <blockquote>
        <p>{children}</p>
        {cite && <footer>{cite}</footer>}
      </blockquote>
    </div>
  );
}

export function FullWidth({ children }: { children: React.ReactNode }) {
  return <div className="tufte-fullwidth">{children}</div>;
}

export function Figure({
  src,
  alt,
  caption,
  fullWidth = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  fullWidth?: boolean;
}) {
  return (
    <figure className={fullWidth ? "tufte-figure tufte-fullwidth" : "tufte-figure"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function MarginFigure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="tufte-marginfigure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export const tufteComponents = {
  Sidenote,
  MarginNote,
  NewThought,
  Epigraph,
  FullWidth,
  Figure,
  MarginFigure,
};
