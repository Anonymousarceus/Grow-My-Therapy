import Link from "next/link";

const clientTypes = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
      </svg>
    ),
    title: "High-Achieving Professionals",
    description:
      "Executives, lawyers, physicians, and leaders who perform at a high level but feel the weight of constant pressure beneath the surface.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Entrepreneurs & Creatives",
    description:
      "Founders, artists, and innovators who thrive on ambition but struggle with the isolation, self-doubt, and burnout that often come with it.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: "Adults Feeling Overwhelmed",
    description:
      "People who look like they have it together but privately feel anxious, stuck, or disconnected — functional on the outside, struggling on the inside.",
  },
];

export default function WhoIHelp() {
  return (
    <section id="who-i-help" className="py-24 lg:py-32 bg-bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Section Header - Left */}
          <div className="lg:col-span-5">
            <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-4">
              Who I Work With
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-text-primary mb-6 leading-tight">
              You Don&apos;t Have to Be in Crisis to Deserve&nbsp;Support
            </h2>
            <p className="font-body text-lg text-text-secondary leading-relaxed mb-8">
              Many of my clients wouldn&apos;t describe themselves as &ldquo;falling
              apart.&rdquo; They&apos;re getting things done. But underneath the
              productivity, something feels off. If that resonates, you&apos;re
              exactly who I work with.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-sm bg-primary px-8 py-4 text-base font-body font-medium text-text-on-dark hover:bg-primary-dark transition-colors duration-200 tracking-wide"
            >
              See If We&apos;re a Good Fit
            </Link>
          </div>

          {/* Client Types - Right */}
          <div className="lg:col-span-7 space-y-6">
            {clientTypes.map((client, index) => (
              <div
                key={index}
                className="bg-bg-white rounded-sm p-8 flex gap-6 items-start hover:shadow-md transition-shadow duration-300"
              >
                <div className="shrink-0 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {client.icon}
                </div>
                <div>
                  <h3 className="font-heading text-xl font-medium text-text-primary mb-2">
                    {client.title}
                  </h3>
                  <p className="font-body text-base text-text-secondary leading-relaxed">
                    {client.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
