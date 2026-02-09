"use client";

import { useState } from "react";
import s from "./clone.module.css";

/* ── Accordion ──────────────────────────── */
function Acc({
  label,
  answer,
  qClass,
  aClass,
  rowClass,
  iconClass,
}: {
  label: string;
  answer: string;
  qClass: string;
  aClass: string;
  rowClass: string;
  iconClass?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={rowClass}>
      <button className={qClass} onClick={() => setOpen(!open)} aria-expanded={open}>
        {label}
        <span
          className={iconClass}
          style={{ transform: open ? "rotate(45deg)" : "rotate(0)" }}
        >
          +
        </span>
      </button>
      {open && <div className={aClass}>{answer}</div>}
    </div>
  );
}

/* ── Page ───────────────────────────────── */
export default function ClonePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={s.clone}>
      {/* ═══ NAV ═══ */}
      <nav className={s.nav}>
        <a href="/clone" className={s.logo}>Lilac Template</a>
        <div className={`${s.navLinks} ${menuOpen ? s.navLinksOpen : ""}`}>
          <a href="#" className={s.navA}>Blog</a>
          <a href="#clone-contact" className={s.navA}>Contact</a>
          <a href="/" className={s.redesignBtn}>Redesign</a>
        </div>
        <button className={s.burger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {/* ═══ HERO ═══ */}
      <section className={s.hero}>
        <div className={s.heroImgWrap}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cloneimg/image.png" alt="Person holding lilac bouquet" className={s.arch} />
        </div>
        <div className={s.heroText}>
          <h1>Live your life in full bloom</h1>
          <p className={s.heroSub}>Therapy for Adults in Minneapolis, MN.</p>
          <a href="#clone-contact" className={s.btn}>
            Connect with me <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </section>

      {/* ═══ INTRO ═══ */}
      <section className={s.intro}>
        <div className={s.introLeft}>
          <h2>Live a fulfilling life.</h2>
          <p>
            Life can be challenging—especially when you&apos;re trying to
            balance your personal and professional life.
          </p>
          <p>
            It&apos;s easy to feel like you&apos;re alone in facing these
            challenges, but I want you to know that I&apos;m here to help.
          </p>
          <div className={s.introLine}>
            <a href="#clone-contact" className={s.link}>
              Get in touch <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
        <div className={s.introRight}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cloneimg/Screenshot 2026-02-09 191437.png"
            alt="Flatlay with lilac flowers, coffee, journal and hat"
          />
        </div>
      </section>

      {/* ═══ SPECIALTIES ═══ */}
      <section className={s.specs}>
        <h2 className={s.specsH}>My Specialties</h2>
        <div className={s.specsGrid}>
          {/* Card 1 */}
          <div className={s.card}>
            <h3>Self-Esteem</h3>
            <p>
              Building a strong sense of self-worth is key to living a fulfilled
              life. Let&apos;s work together to bolster your self-esteem.
            </p>
            <div className={s.cardImgWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cloneimg/Screenshot 2026-02-09 191552.png"
                alt="Self-esteem therapy"
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className={s.card } >
            <h3>Relationships</h3>
            <p>
              Navigating relationships can be complex. I&apos;m here to guide
              you through these complexities to help you form healthier connections.
            </p>
            <div className={s.cardImgWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cloneimg/Screenshot 2026-02-09 191626.png"
                alt="Relationship therapy"
              />
            </div>
          </div>

          {/* Card 3 */}
          <div className={s.card}>
            <h3>Burnout</h3>
            <p>
              Feeling overwhelmed by your career is more common than you think.
              Together, we&apos;ll identify strategies to manage and prevent burnout.
            </p>
            <div className={s.cardImgWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cloneimg/Screenshot 2026-02-09 191657.png"
                alt="Burnout recovery"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PAIN POINTS ═══ */}
      <section className={s.pain}>
        <div className={s.painImg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cloneimg/Screenshot 2026-02-09 194635.png"
            alt="Woman at peace"
          />
        </div>
        <div className={s.painText}>
          <h2>You don&apos;t have to do this all <em>alone.</em></h2>
          <p className={s.painLead}>If you are facing any of these, there&apos;s hope:</p>
          <ul className={s.painUl}>
            <li>Persistent feelings of sadness or hopelessness</li>
            <li>Trouble focusing or making decisions</li>
            <li>Difficulty maintaining relationships</li>
            <li>Feeling constantly exhausted or unmotivated</li>
            <li>A pervasive sense of being overwhelmed</li>
          </ul>
          <p className={s.painClose}>
            With empathy and guidance, we&apos;ll work together to navigate the
            challenges life throws your way.
          </p>
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section className={s.about}>
        <div className={s.aboutInner}>
          <div className={s.aboutLeft}>
            <h2>Hi, I&apos;m Lilac.</h2>
            <p>
              I&apos;m committed to providing a safe and supportive environment
              where we can explore your thoughts, feelings, and behaviors. With
              empathy and guidance, we&apos;ll work together to navigate the
              challenges life throws your way.
            </p>
            <a href="#clone-contact" className={s.btn}>
              Let&apos;s chat <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
          <div className={s.aboutRight}>
            {/* <div className={s.aboutArch}> */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {/* <img src="/cloneimg/image.png" alt="Person with lilac bouquet" className={s.arch} /> */}
            {/* </div> */}
            <div >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cloneimg/Screenshot 2026-02-09 194142.png"
                alt="White blossoms"
                // className={s.circle}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className={s.faq}>
        <div className={s.faqArch}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cloneimg/Screenshot 2026-02-09 193850.png"
            alt="Dried lavender flowers"
            className={s.arch}
          />
        </div>
        <div className={s.faqBody}>
          <h2>FAQs</h2>
          <Acc
            label="Do you take insurance?"
            answer="I am an out-of-network provider, which means I do not bill insurance directly. However, I can provide you with a superbill that you may submit to your insurance company for potential reimbursement."
            qClass={s.faqQ}
            aClass={s.faqA}
            rowClass={s.faqRow}
            iconClass={s.faqPlus}
          />
          <Acc
            label="What are your rates?"
            answer="My standard rate for a 50-minute individual therapy session is $175. I also offer a limited number of reduced-fee spots depending on availability."
            qClass={s.faqQ}
            aClass={s.faqA}
            rowClass={s.faqRow}
            iconClass={s.faqPlus}
          />
          <Acc
            label="Do you have any openings?"
            answer="Availability shifts regularly. The best way to find out about current openings is to reach out via the contact form or give me a call."
            qClass={s.faqQ}
            aClass={s.faqA}
            rowClass={s.faqRow}
            iconClass={s.faqPlus}
          />
        </div>
      </section>

      {/* ═══ CREDENTIALS ═══ */}
      <section className={s.creds}>
        <div className={s.credsInner}>
          <h2 className={s.credsH}>My Professional Background</h2>
          <Acc
            label="Education"
            answer="Master of Arts in Clinical Psychology, University of Minnesota"
            qClass={s.credQ}
            aClass={s.credA}
            rowClass={s.credRow}
          />
          <Acc
            label="Licensure"
            answer="Licensed Professional Clinical Counselor (LPCC), State of Minnesota"
            qClass={s.credQ}
            aClass={s.credA}
            rowClass={s.credRow}
          />
          <Acc
            label="Certifications"
            answer="Certified in EMDR Therapy; Trained in CBT and DBT modalities"
            qClass={s.credQ}
            aClass={s.credA}
            rowClass={s.credRow}
          />
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section id="clone-contact" className={s.cta}>
        <h3>Get started today.</h3>
        <p>
          Ready to take the first step towards a happier, healthier you?
          Contact me to book your first session. I look forward to starting
          this therapeutic journey with you.
        </p>
        <a href="mailto:email@example.com" className={`${s.btn} ${s.btnWhite}`}>
          Get in touch <span aria-hidden="true">&rarr;</span>
        </a>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className={s.foot}>
        <div className={s.footGrid}>
          <div className={s.footBrand}>
            <h4>Lilac Template</h4>
            <p>123 Example Road</p>
            <p>Minneapolis, MN</p>
            <div style={{ marginTop: "1.2rem" }}>
              <a href="mailto:email@example.com">email@example.com</a>
              <a href="tel:5555555555">(555) 555-5555</a>
            </div>
          </div>
          <div className={s.footCol}>
            <h4>Hours</h4>
            <p>Monday – Friday</p>
            <p>10am – 6pm</p>
          </div>
          <div className={s.footCol}>
            <h4>Find</h4>
            <div className={s.footLinks}>
              <a href="#" className={s.footLink}>Home</a>
              <a href="#clone-contact" className={s.footLink}>Contact</a>
              <a href="#" className={s.footLink}>Blog</a>
            </div>
          </div>
        </div>

        <div className={s.footBar}>
          <div className={s.footLegal}>
            <a href="#" className={s.footLegalA}>Privacy &amp; Cookies Policy</a>
            <a href="#" className={s.footLegalA}>Good Faith Estimate</a>
            <a href="#" className={s.footLegalA}>Website Terms &amp; Conditions</a>
            <a href="#" className={s.footLegalA}>Disclaimer</a>
          </div>
          <p className={s.footCredit}>
            Website Template Credits: <a href="#">Go Bloom Creative</a>
          </p>
          <p className={s.footCopy}>
            All Rights Reserved &copy; 2024 Your Business Name Here, LLC.
          </p>
        </div>
      </footer>
    </div>
  );
}
