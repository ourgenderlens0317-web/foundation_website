import Link from "next/link";
import CTASection from "@/components/CTASection";
import PillarCard from "@/components/PillarCard";
import SectionHeading from "@/components/SectionHeading";
import ValueCard from "@/components/ValueCard";
import {
  homeValues,
  mission,
  missionGuiding,
  pillars,
  site,
  vision,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden border-b border-border bg-gradient-to-r from-baby-pink via-baby-pink-soft to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-baby-pink-deep">
              {site.name}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              With Trust We Build Society
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              Creating sustainable social impact by advancing gender equity,
              strengthening education, and nurturing child development.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                About the Foundation
              </Link>
              <Link
                href="https://ourgenderlens.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-baby-pink-soft"
              >
                Explore Our Gender Lens
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-border bg-white p-8 shadow-sm shadow-baby-pink/20">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-baby-pink-deep">
              Vision
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {vision}
            </p>
          </article>
          <article className="rounded-[2rem] bg-baby-pink-soft p-8 ring-1 ring-border">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-baby-pink-deep">
              Mission
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {mission}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {missionGuiding}
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-border bg-baby-pink-soft">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow="Our Work"
            title="Three interconnected pillars"
            description="Our work is centred around Gender, Education, and Child Development—fundamental to creating inclusive communities and empowering future generations."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <PillarCard
                key={pillar.title}
                title={pillar.title}
                description={pillar.description}
                index={index + 1}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Core Values"
          title="What guides every initiative"
          description="Trust, Kindness, Integrity, and Collaboration shape how we research, partner, and create change."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homeValues.map((value) => (
            <ValueCard
              key={value.title}
              title={value.title}
              description={value.description}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="rounded-[2rem] bg-gradient-to-br from-baby-pink to-baby-pink-soft p-8 sm:p-10">
            <SectionHeading
              eyebrow="Flagship Initiative"
              title="Our Gender Lens"
              description="Our Gender Lens is a gender-responsive research platform focused on using evidence to inform more inclusive and equitable systems across climate, technology, education, and health."
            />
            <Link
              href="https://ourgenderlens.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Learn more about Our Gender Lens
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Join us in building a more inclusive society"
        description="Explore our story, meet the people behind the work, and discover how research and collaboration can create lasting social impact."
        primaryHref="/about"
        primaryLabel="About Us"
        secondaryHref="/team"
        secondaryLabel="Meet Our Team"
      />
    </>
  );
}
