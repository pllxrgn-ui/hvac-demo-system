type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  body?: string;
};

export function SectionHeader({ eyebrow, title, body }: SectionHeaderProps) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3 text-center">
      {eyebrow ? (
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f05a28]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold leading-tight text-[var(--demo-text)] md:text-5xl">
        {title}
      </h2>
      {body ? <p className="text-base leading-7 text-[var(--demo-muted)] md:text-lg">{body}</p> : null}
    </div>
  );
}
