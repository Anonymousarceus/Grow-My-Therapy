"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

const faqs = [
  {
    question: "What should I expect in my first session?",
    answer:
      "Your first session is all about getting to know each other. We'll talk about what brings you to therapy, your history, and what you're hoping to get out of our work together. It's a relaxed, judgment-free conversation — think of it as an extended check-in rather than diving straight into intense work. By the end, we'll have a clearer picture of your goals and a plan for moving forward.",
  },
  {
    question: "How long does therapy typically last?",
    answer:
      "It depends on your goals and what you're working through. Some clients find meaningful relief in 12–16 sessions, while others benefit from longer-term work. We'll regularly check in on your progress and adjust as needed. My goal is to help you build the tools you need — not to keep you in therapy forever.",
  },
  {
    question: "Do you offer telehealth sessions?",
    answer:
      "Yes. I offer secure, HIPAA-compliant video sessions for anyone located in California. Telehealth can be just as effective as in-person therapy and offers more flexibility for busy schedules. Many of my clients alternate between in-person visits at my Santa Monica office and telehealth sessions.",
  },
  {
    question: "What does EMDR therapy involve?",
    answer:
      "EMDR (Eye Movement Desensitization and Reprocessing) uses guided eye movements or other forms of bilateral stimulation to help your brain process traumatic memories. It's well-researched and highly effective for trauma, anxiety, and PTSD. During EMDR sessions, you'll focus on a disturbing memory while engaging in the bilateral stimulation, which helps reduce the emotional charge of the memory over time.",
  },
  {
    question: "How do I know if therapy is right for me?",
    answer:
      "If you're feeling stuck, overwhelmed, anxious, or like you're just going through the motions — therapy can help. You don't need to be in crisis to benefit from professional support. Many of my clients are high-functioning but feel that something is off beneath the surface. A free consultation call is a great first step to see if we're a good fit.",
  },
  {
    question: "What are your fees, and do you accept insurance?",
    answer:
      "I'm an out-of-network provider, which means I don't bill insurance directly. However, I can provide you with a superbill that you can submit to your insurance company for potential reimbursement. I believe this model allows me to provide the highest quality of care without the limitations that insurance companies often impose on treatment.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 lg:py-32 bg-bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Section Header */}
          <div className="lg:col-span-4">
            <p className="font-body text-sm font-medium tracking-[0.2em] uppercase text-accent mb-4">
              Common Questions
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium text-text-primary mb-6 leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-base text-text-secondary leading-relaxed mb-8">
              Starting therapy can feel like a big step. Here are answers to some of the
              questions I hear most often. If there&apos;s something else on your mind,
              don&apos;t hesitate to reach out.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center font-body text-sm font-medium text-primary hover:text-primary-dark transition-colors duration-200 tracking-wide"
            >
              Still have questions? Let&apos;s talk
              <svg
                className="ml-2 w-4 h-4"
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
            </a>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-neutral-300">
              {faqs.map((faq, index) => (
                <div key={index} className="py-6">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-start justify-between text-left"
                    aria-expanded={openIndex === index}
                  >
                    <span className="font-heading text-lg font-medium text-text-primary pr-8">
                      {faq.question}
                    </span>
                    <ChevronDownIcon
                      className={`w-5 h-5 shrink-0 text-primary mt-1 transition-transform duration-300 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index
                        ? "max-h-96 opacity-100 mt-4"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="font-body text-base text-text-secondary leading-relaxed pr-12">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
