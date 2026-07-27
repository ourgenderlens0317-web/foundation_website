type TeamCardProps = {
  name: string;
  role: string;
  bio: string;
};

export default function TeamCard({ name, role, bio }: TeamCardProps) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <article className="rounded-3xl border border-border bg-white p-6 shadow-sm shadow-baby-pink/20">
      <div className="flex items-start gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-baby-pink text-sm font-semibold text-foreground"
          aria-hidden="true"
        >
          {initials}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">{name}</h3>
          <p className="mt-1 text-sm font-medium text-baby-pink-deep">{role}</p>
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
        {bio}
      </p>
    </article>
  );
}
