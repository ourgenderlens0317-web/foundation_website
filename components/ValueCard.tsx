type ValueCardProps = {
  title: string;
  description: string;
};

export default function ValueCard({ title, description }: ValueCardProps) {
  return (
    <article className="rounded-3xl border border-border bg-white p-6 shadow-sm shadow-baby-pink/30">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-baby-pink text-sm font-semibold text-foreground">
        {title.charAt(0)}
      </div>
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        {description}
      </p>
    </article>
  );
}
