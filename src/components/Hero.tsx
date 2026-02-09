import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-bg-cream pt-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 max-w-xl">
            <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-6">
              Licensed Clinical Psychologist &bull; Santa Monica, CA
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-medium text-text-primary leading-tight mb-6">
              Compassionate Therapy for Anxiety, Trauma &amp; Burnout in Santa&nbsp;Monica
            </h1>
            <p className="font-body text-lg text-text-secondary leading-relaxed mb-8">
              I help high-achieving professionals who feel functional on the outside
              but overwhelmed on the inside. Together, we&apos;ll build a path toward
              clarity, calm, and lasting resilience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-4 text-base font-body font-medium text-text-on-dark hover:bg-primary-dark transition-colors duration-200 tracking-wide"
              >
                Schedule a Free Consultation
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center rounded-sm border-2 border-primary px-8 py-4 text-base font-body font-medium text-primary hover:bg-primary hover:text-text-on-dark transition-colors duration-200 tracking-wide"
              >
                Explore Services
              </Link>
            </div>
            <p className="mt-6 text-sm font-body text-text-light">
              In-person in Santa Monica &bull; Telehealth across California
            </p>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-4/5 max-w-lg mx-auto lg:mx-0 lg:ml-auto overflow-hidden rounded-sm">
              <Image
                src="/images/dr-maya-reynolds.png"
                alt="Dr. Maya Reynolds, Licensed Clinical Psychologist in Santa Monica"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-sm -z-10 hidden lg:block" />
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-sm -z-10 hidden lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
