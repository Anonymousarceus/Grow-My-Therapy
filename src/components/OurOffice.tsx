import Image from "next/image";

export default function OurOffice() {
  return (
    <section id="office" className="py-24 lg:py-32 bg-bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-4">
            Where Healing Happens
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-text-primary mb-6">
            Our Santa Monica Office
          </h2>
          <p className="font-body text-lg text-text-secondary leading-relaxed">
            Located in the heart of Santa Monica, our office is designed to feel like
            a calm, private retreat — a grounding space where you can slow down, feel
            safe, and do the meaningful work of therapy. Every detail was chosen with
            your comfort in mind.
          </p>
        </div>

        {/* Office Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6">
          {/* Large feature image */}
          <div className="md:col-span-7 relative aspect-4/3 rounded-sm overflow-hidden">
            <Image
              src="/images/office1.jpeg"
              alt="Dr. Maya Reynolds' therapy office in Santa Monica — warm, inviting waiting area"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 58vw"
            />
          </div>

          {/* Stacked images */}
          <div className="md:col-span-5 grid grid-rows-2 gap-4 lg:gap-6">
            <div className="relative aspect-3/2 rounded-sm overflow-hidden">
              <Image
                src="/images/office2.jpeg"
                alt="Comfortable seating area in Dr. Reynolds' therapy office"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 42vw"
              />
            </div>
            <div className="relative aspect-3/2 rounded-sm overflow-hidden">
              <Image
                src="/images/office1.jpeg"
                alt="Peaceful interior of Dr. Reynolds' Santa Monica therapy practice"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 object-[center_30%]"
                sizes="(max-width: 768px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>

        {/* Office Details */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-text-primary mb-1">
                Convenient Location
              </h3>
              <p className="font-body text-sm text-text-secondary leading-relaxed">
                123th Street 45 W, Santa Monica, CA 90401. Easy access from the
                Westside with nearby parking available.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-text-primary mb-1">
                Private & Secure
              </h3>
              <p className="font-body text-sm text-text-secondary leading-relaxed">
                A confidential, welcoming environment where your privacy and comfort
                are the top priority from the moment you walk in.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-text-primary mb-1">
                Calming Atmosphere
              </h3>
              <p className="font-body text-sm text-text-secondary leading-relaxed">
                Natural light, warm tones, and thoughtful design create a grounding
                space that helps you feel at ease before the session even begins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
