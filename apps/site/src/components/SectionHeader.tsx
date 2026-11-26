interface SectionHeaderProps {
  id: string;
  index: string;
  title: string;
  description: string;
}

export function SectionHeader({ id, index, title, description }: SectionHeaderProps) {
  return (
    <header className="section-heading">
      <div className="section-kicker" aria-hidden="true">
        <span>{index}</span>
        <span className="section-rule" />
      </div>
      <div className="section-heading-copy">
        <h2 id={id}>{title}</h2>
        <p>{description}</p>
      </div>
    </header>
  );
}
