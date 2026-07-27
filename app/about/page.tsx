import type { Metadata } from "next";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import PillarCard from "@/components/PillarCard";
import SectionHeading from "@/components/SectionHeading";
import ValueCard from "@/components/ValueCard";
import { aboutValues, pillars, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name}, our story, pillars of work, values, and promise.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={site.name}
        title="With Trust We Build Society"
        description="At Ishkki Foundation, we believe that meaningful change begins with trust, grows through kindness, and flourishes when communities come together with a shared purpose. We are a purpose-driven, research-informed social impact organisation committed to building a more equitable, educated, and compassionate society."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Our Focus"
          title="Three interconnected pillars"
          description="Our work is centred around Gender, Education, and Child Development—because we believe these are fundamental to creating inclusive communities and empowering future generations."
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
      </section>

      <section className="border-y border-border bg-baby-pink-soft">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Our Journey"
              title="It began with Our Gender Lens"
            />
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                Our journey began with Our Gender Lens, a research and advocacy
                platform dedicated to generating knowledge, encouraging
                dialogue, and promoting evidence-based solutions for gender
                equity. As our flagship initiative, it reflects our commitment
                to understanding social challenges before designing meaningful
                interventions.
              </p>
              <p>
                As Ishkki Foundation grows, we are expanding our work across
                Education and Child Development, developing initiatives that
                strengthen learning ecosystems, empower individuals, support
                families, and nurture the holistic development of children.
                Through research, partnerships, advocacy, and community
                engagement, we aspire to create sustainable solutions that make
                a lasting difference.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Partnerships"
          title="Social change is a collective effort"
          description="We recognise that social change cannot be achieved by a single organisation. It requires collaboration between communities, educators, researchers, institutions, policymakers, businesses, and citizens. Therefore, we actively seek partnerships that amplify impact and create opportunities for collective action."
        />
      </section>

      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow="Core Values"
            title="Everything we do is guided by our values"
            description="At Ishkki Foundation, we believe that every conversation, every initiative, and every partnership has the potential to create a ripple effect of positive change."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutValues.map((value) => (
              <ValueCard
                key={value.title}
                title={value.title}
                description={value.description}
              />
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Together, we are building a future where knowledge inspires action,
            opportunities are accessible to all, and every individual can live
            with dignity, confidence, and hope.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="rounded-[2rem] border border-border bg-baby-pink-soft p-8 sm:p-10">
          <SectionHeading
            eyebrow="Our Promise"
            title="Trusted impact through research, education, advocacy, and community-driven action"
            description="To remain a trusted organisation that creates meaningful impact through research, education, advocacy, and community-driven action—building stronger communities, empowering individuals, and contributing to a more inclusive society."
          />
          <p className="mt-8 text-lg font-semibold text-foreground">
            Ishkki Foundation
          </p>
          <p className="mt-1 text-muted">{site.tagline}</p>
        </div>
      </section>

      <CTASection
        title="Meet the people behind the mission"
        description="Our strength lies in the people who share a common vision of building a more equitable and compassionate society."
        primaryHref="/team"
        primaryLabel="Our Team"
        secondaryHref="https://ourgenderlens.netlify.app/"
        secondaryLabel="Our Gender Lens"
      />
    </>
  );
}
