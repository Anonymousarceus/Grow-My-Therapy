const approaches = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    title: "Cognitive Behavioral Therapy",
    abbr: "CBT",
    description:
      "Identify and reshape thought patterns that fuel anxiety, stress, and self-doubt. CBT gives you practical, real-world tools to change how you think and feel.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.64 0 8.577 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.64 0-8.577-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "EMDR Therapy",
    abbr: "EMDR",
    description:
      "Eye Movement Desensitization and Reprocessing helps your brain process traumatic memories naturally, reducing their emotional charge and freeing you from the past.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: "Mindfulness-Based Practices",
    abbr: "MBP",
    description:
      "Learn to stay present and observe your inner experience without judgment. Mindfulness builds emotional awareness and helps you respond rather than react.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: "Body-Oriented Techniques",
    abbr: "Somatic",
    description:
      "Your body holds the story of your stress and trauma. Somatic approaches help you tune in to physical sensations, release tension, and build physiological regulation.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="py-24 lg:py-32 bg-bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-4">
            My Approach
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-text-primary mb-6">
            Evidence-Based, Human-Centered
          </h2>
          <p className="font-body text-lg text-text-secondary leading-relaxed">
            I draw from multiple therapeutic modalities to create a treatment plan that
            fits your unique experience. Every session is trauma-informed, safety-first,
            and carefully paced.
          </p>
        </div>

        {/* Approach Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {approaches.map((approach, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-sm bg-bg-cream hover:bg-secondary-dark transition-colors duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                {approach.icon}
              </div>
              <h3 className="font-heading text-lg font-semibold text-text-primary mb-1">
                {approach.title}
              </h3>
              <p className="font-body text-xs font-medium tracking-widest uppercase text-accent mb-4">
                {approach.abbr}
              </p>
              <p className="font-body text-sm text-text-secondary leading-relaxed">
                {approach.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
