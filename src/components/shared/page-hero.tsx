import { Reveal } from "./reveal";

/**
 * Compact hero used at the top of interior pages.
 */
export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-12 lg:pt-40 lg:pb-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-char-grain" />
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-ember/15 blur-[110px]" />
        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-gold/12 blur-[110px]" />
      </div>
      <div className="container-wide text-center">
        <Reveal>
          <span className="eyebrow mb-4 justify-center">
            <span className="h-px w-6 bg-gold/60" />
            {eyebrow}
          </span>
          <h1 className="mx-auto max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
