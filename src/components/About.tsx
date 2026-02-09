import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-4/5 max-w-md mx-auto lg:mx-0 overflow-hidden rounded-sm">
              <Image
                src="/images/dr-maya-reynolds.png"
                alt="Dr. Maya Reynolds in her Santa Monica therapy office"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-sm -z-10 hidden lg:block" />
          </div>

          {/* Text Content */}
          <div className="max-w-xl">
            <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-4">
              About Dr. Reynolds
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-text-primary mb-6 leading-tight">
              A Warm, Grounded Approach to Healing
            </h2>
            <div className="space-y-5 font-body text-base text-text-secondary leading-relaxed">
              <p>
                I&apos;m Dr. Maya Reynolds, a licensed clinical psychologist based in
                Santa Monica, California. I specialize in working with adults—particularly
                high-achieving professionals, entrepreneurs, and creatives—who are
                navigating anxiety, trauma, burnout, and perfectionism.
              </p>
              <p>
                Many of my clients describe themselves as &ldquo;functional on the outside but
                overwhelmed on the inside.&rdquo; They&apos;re successful in their careers
                but struggling internally with racing thoughts, exhaustion, or a lingering
                sense that something isn&apos;t right.
              </p>
              <p>
                My approach is warm, collaborative, and grounded. Sessions are structured
                yet reflective, using evidence-based methods including CBT, EMDR,
                mindfulness-based practices, and body-oriented techniques. Everything we do
                together is trauma-informed, carefully paced, and focused on building both
                emotional and physiological regulation.
              </p>
            </div>

            {/* Credentials */}
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="border-l-2 border-accent pl-4">
                <p className="font-heading text-lg font-semibold text-text-primary">PsyD</p>
                <p className="font-body text-sm text-text-light">Clinical Psychology</p>
              </div>
              <div className="border-l-2 border-accent pl-4">
                <p className="font-heading text-lg font-semibold text-text-primary">Licensed</p>
                <p className="font-body text-sm text-text-light">State of California</p>
              </div>
              <div className="border-l-2 border-accent pl-4">
                <p className="font-heading text-lg font-semibold text-text-primary">EMDR</p>
                <p className="font-body text-sm text-text-light">Certified Therapist</p>
              </div>
              <div className="border-l-2 border-accent pl-4">
                <p className="font-heading text-lg font-semibold text-text-primary">10+ Years</p>
                <p className="font-body text-sm text-text-light">Clinical Experience</p>
              </div>
            </div>

            <Link
              href="#contact"
              className="mt-10 inline-flex items-center justify-center rounded-sm bg-primary px-8 py-4 text-base font-body font-medium text-text-on-dark hover:bg-primary-dark transition-colors duration-200 tracking-wide"
            >
              Get to Know Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
