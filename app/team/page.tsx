import type { Metadata } from "next";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import TeamCard from "@/components/TeamCard";
import { site, teamMembers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Team",
  description: `Meet the leadership and research team behind ${site.name}.`,
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="People guided by trust and meaningful impact"
        description="At Ishkki Foundation, our strength lies in the people who share a common vision of building a more equitable and compassionate society. Guided by trust, integrity, and a commitment to meaningful impact, our team brings together diverse expertise in research, leadership, and community engagement."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Leadership"
          title="Working across Gender, Education, and Child Development"
          description="Together, we work towards advancing our mission across Gender, Education, and Child Development, creating initiatives that inspire positive change and lasting social impact."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {teamMembers.map((member) => (
            <TeamCard
              key={member.name}
              name={member.name}
              role={member.role}
              bio={member.bio}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-baby-pink-soft">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm shadow-baby-pink/20 ring-1 ring-border sm:p-10">
            <SectionHeading
              eyebrow="Flagship Platform"
              title="The Our Gender Lens Team"
              description="Our Gender Lens is the Foundation's flagship research and advocacy platform dedicated to advancing gender equity through evidence-based research, dialogue, and knowledge sharing."
            />
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              The platform is supported by a dedicated team of researchers,
              writers, editors, and contributors who work collaboratively to
              produce high-quality research, publications, and thought
              leadership. Together, they strive to amplify diverse perspectives,
              encourage informed conversations, and bridge the gap between
              research and action.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Join Our Journey"
        description="Creating lasting social impact is a collective effort. We welcome researchers, educators, professionals, volunteers, students, and organisations who share our vision of building a more inclusive society. Together, with trust, we build society."
        primaryHref="https://ourgenderlens.netlify.app/"
        primaryLabel="Explore Our Gender Lens"
        secondaryHref="/about"
        secondaryLabel="About the Foundation"
      />
    </>
  );
}
