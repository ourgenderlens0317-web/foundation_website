type PillarCardProps = {
  title: string;
  description: string;
  index?: number;
};

export default function PillarCard({
  title,
  description,
  index,
}: PillarCardProps) {
  return (
    <article className="rounded-3xl bg-baby-pink-soft p-6 ring-1 ring-border">
      {typeof index === "number" ? (
        <p className="mb-3 text-sm font-semibold text-baby-pink-deep">
          0{index}
        </p>
      ) : null}
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        {description}
      </p>
    </article>
  );
}
