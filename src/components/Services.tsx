import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Anxiety & Panic Therapy",
    description:
      "Persistent worry, racing thoughts, and panic attacks don't have to control your life. Using CBT and mindfulness-based techniques, I'll help you understand your anxiety patterns and develop practical tools to feel grounded and in control again.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&crop=center",
    alt: "Calm abstract interior representing anxiety therapy",
  },
  {
    title: "Trauma Therapy",
    description:
      "Whether you've experienced a single traumatic event or carry the weight of complex trauma, healing is possible. Through EMDR and body-oriented techniques, we'll work at your pace to process painful experiences and reclaim a sense of safety.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&crop=center",
    alt: "Peaceful nature scene representing trauma healing",
  },
  {
    title: "Burnout & Stress Therapy",
    description:
      "When high performance comes at the cost of your well-being, something has to shift. I help professionals and entrepreneurs break the cycle of chronic stress, reconnect with what matters, and build sustainable ways of living and working.",
    image:
      "https://images.unsplash.com/photo-1499728603263-13726abce5fd?w=600&h=400&fit=crop&crop=center",
    alt: "Serene workspace representing burnout recovery",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-4">
            How I Can Help
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-text-primary mb-6">
            Specialized Therapy Services
          </h2>
          <p className="font-body text-lg text-text-secondary leading-relaxed">
            Every person&apos;s experience is unique. I offer evidence-based therapy
            tailored to your specific needs, helping you move from surviving to
            thriving.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-bg-cream rounded-sm overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative aspect-3/2 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-8">
                <h3 className="font-heading text-xl lg:text-2xl font-medium text-text-primary mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-base text-text-secondary leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link
                  href="#contact"
                  className="inline-flex items-center font-body text-sm font-medium text-primary hover:text-primary-dark transition-colors duration-200 tracking-wide group/link"
                >
                  Learn More
                  <svg
                    className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
