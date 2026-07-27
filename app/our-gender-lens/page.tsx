import type { Metadata } from "next";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ValueCard from "@/components/ValueCard";
import {
  genderLensSectors,
  genderLensValues,
  site,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Gender Lens",
  description:
    "Our Gender Lens is a gender-responsive research platform focused on using evidence to inform more inclusive and equitable systems.",
};

export default function OurGenderLensPage() {
  return (
    <>
      <PageHero
        eyebrow="Gender Vertical"
        title="Our Gender Lens"
        description="Under our Gender vertical is the research platform Our Gender Lens. Our Gender Lens is a gender-responsive research platform focused on using evidence to inform more inclusive and equitable systems. We believe research should move beyond theory and directly contribute to better policies, stronger institutions, and meaningful social impact."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Evidence that informs inclusive systems"
          />
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              We work across climate, technology, education, and health,
              examining how these sectors affect people in both rural and urban
              contexts. Our goal is to understand structural challenges,
              highlight gaps, and contribute to solutions that are practical,
              sustainable, and grounded in evidence.
            </p>
            <p>
              We apply a gender lens as an analytical framework to ensure that
              policies, systems, and solutions are designed with fairness and
              context in mind. We recognize that gender intersects with
              geography, access, and structural inequality, and we aim to
              reflect these realities in our research.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-baby-pink-soft">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow="Focus Areas"
            title="Sectors where we apply a gender lens"
            description="Our research spans interconnected systems that shape opportunity, access, and equity in everyday life."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {genderLensSectors.map((sector) => (
              <div
                key={sector}
                className="rounded-3xl bg-white px-5 py-8 text-center shadow-sm shadow-baby-pink/20 ring-1 ring-border"
              >
                <p className="text-lg font-semibold text-foreground">{sector}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Guiding Values"
          title="What shapes Our Gender Lens"
          description="Our work is guided by three core values: Rigorous Research, Promoting Equity amongst Genders, and Inclusivity."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {genderLensValues.map((value) => (
            <ValueCard
              key={value.title}
              title={value.title}
              description={value.description}
            />
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="rounded-[2rem] bg-gradient-to-br from-baby-pink to-baby-pink-soft p-8 sm:p-10">
            <SectionHeading
              eyebrow={site.name}
              title="Research that bridges knowledge and action"
              description="By applying a gender lens across systems and contexts, we aim to highlight structural challenges and contribute to solutions that are practical, sustainable, and grounded in evidence."
            />
          </div>
        </div>
      </section>

      <CTASection
        title="Meet the team behind the research"
        description="Our Gender Lens is supported by researchers, writers, editors, and contributors working to amplify diverse perspectives and bridge the gap between research and action."
        primaryHref="/team"
        primaryLabel="Our Team"
        secondaryHref="/about"
        secondaryLabel="About Us"
      />
    </>
  );
}
