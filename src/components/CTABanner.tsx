import Link from "next/link";

export default function CTABanner() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative bg-bg-sage rounded-sm overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative px-8 py-16 sm:px-16 sm:py-20 lg:px-24 lg:py-24 text-center">
            <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent-light mb-4">
              Ready to Begin?
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium text-text-on-dark mb-6 max-w-3xl mx-auto leading-tight">
              Take the First Step Toward Feeling Like Yourself Again
            </h2>
            <p className="font-body text-lg text-text-on-dark/80 leading-relaxed max-w-2xl mx-auto mb-10">
              You don&apos;t have to have it all figured out before reaching out.
              A free 15-minute consultation is a simple, no-pressure way to see if
              we&apos;re the right fit. I&apos;m here when you&apos;re ready.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="tel:+13105551234"
                className="inline-flex items-center justify-center rounded-sm bg-accent px-8 py-4 text-base font-body font-medium text-white hover:bg-accent-dark transition-colors duration-200 tracking-wide"
              >
                Call (310) 555-1234
              </Link>
              <Link
                href="mailto:hello@drmayareynolds.com"
                className="inline-flex items-center justify-center rounded-sm border-2 border-text-on-dark/30 px-8 py-4 text-base font-body font-medium text-text-on-dark hover:bg-white/10 transition-colors duration-200 tracking-wide"
              >
                Send an Email
              </Link>
            </div>

            {/* Location info */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-text-on-dark/70">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span className="font-body text-sm">123th Street 45 W, Santa Monica, CA 90401</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                </svg>
                <span className="font-body text-sm">Telehealth available across California</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
