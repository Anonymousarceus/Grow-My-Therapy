const testimonials = [
  {
    quote:
      "I came to Dr. Reynolds feeling completely burned out and disconnected from myself. Her warm, structured approach helped me understand my patterns and build tools I actually use every day. For the first time in years, I feel like I'm living rather than just surviving.",
    name: "Sarah M.",
    role: "Marketing Executive",
  },
  {
    quote:
      "After years of avoiding my trauma, I finally felt safe enough to face it. Dr. Reynolds guided me through EMDR with such care and patience. The panic attacks that used to control my life have become manageable, and I feel fundamentally different.",
    name: "James L.",
    role: "Tech Entrepreneur",
  },
  {
    quote:
      "As someone who's always been 'the strong one,' admitting I needed help was hard. Dr. Reynolds made it feel natural. She understood the pressure of being a high performer and helped me find balance without sacrificing my ambition.",
    name: "Priya K.",
    role: "Creative Director",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-bg-sage">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent-light mb-4">
            Client Experiences
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-text-on-dark mb-6">
            Words From Those I&apos;ve Worked With
          </h2>
          <p className="font-body text-lg text-text-on-dark/80 leading-relaxed">
            The names and identifying details below have been changed to protect
            client privacy. These reflect the general experiences of past clients.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-bg-white/10 backdrop-blur-sm rounded-sm p-8 lg:p-10 border border-white/10"
            >
              {/* Quote icon */}
              <svg
                className="w-10 h-10 text-accent-light/60 mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
              </svg>
              <blockquote className="font-body text-base text-text-on-dark/90 leading-relaxed mb-8">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div>
                <p className="font-heading text-base font-semibold text-text-on-dark">
                  {testimonial.name}
                </p>
                <p className="font-body text-sm text-text-on-dark/60">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
