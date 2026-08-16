import Image from "next/image";

const experience = [
  { period: "Feb — Mar 2026", place: "Nightcliff High School", role: "Preservice Mathematics Teacher", detail: "Taught full-load Year 8–9 Mathematics under mentor supervision, supported learners of varying abilities including EAL/D students, and created assessments, slides and worksheets." },
  { period: "Jul — Oct 2024", place: "Katherine Visitor Information Centre", role: "Officer", detail: "Connected visitors with travel advice across Katherine and the Northern Territory, managed bookings, and handled retail sales and payments." },
  { period: "Jul 2023 — Oct 2024", place: "Katherine Country Club Inc.", role: "Bar & Bistro Supervisor", detail: "Led busy daily operations, trained and supported staff, delegated tasks, and delivered responsive customer service." },
  { period: "Jul 2021 — Jun 2023", place: "Hunan Alpaca Education Technology Co., Ltd.", role: "Online English Teacher", detail: "Designed tailored English learning plans, taught PTE exam skills and gave practical feedback on student work." },
  { period: "Nov 2020 — Mar 2021", place: "KPMG Huazhan, Beijing", role: "Auditor", detail: "Audited cash and cash equivalents, verified confirmations, and completed fixed asset and stock inventories for listed companies." },
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Johanna Li, home">JL<span>.</span></a>
        <div className="navLinks"><a href="#about">About</a><a href="#experience">Experience</a><a href="#education">Education</a><a className="navCta" href="mailto:lihuizhong11543@gmail.com">Let&apos;s talk</a></div>
      </nav>

      <section className="hero" id="top">
        <div className="heroCopy">
          <p className="eyebrow">Secondary educator · Darwin, NT</p>
          <h1>Numbers make sense.<br /><em>People make them matter.</em></h1>
          <p className="heroIntro">I&apos;m Johanna Li, an emerging Mathematics and Business teacher creating clear, supportive classrooms where every learner can find their way in.</p>
          <div className="heroActions"><a className="button primary" href="#experience">Explore my journey <span>↘</span></a><a className="textLink" href="mailto:lihuizhong11543@gmail.com">Get in touch <span>→</span></a></div>
        </div>
        <div className="portraitWrap" aria-label="Portrait of Johanna Li">
          <div className="portraitCard"><Image src="/johanna-li-portrait.jpg" alt="Johanna Huizhong Li outdoors" fill priority sizes="(max-width: 760px) 82vw, 34vw" /></div>
          <div className="orbit orbitOne" /><div className="orbit orbitTwo" />
          <div className="note"><b>Now</b><span>Master of Secondary Teaching</span></div>
        </div>
      </section>

      <section className="introBand" id="about">
        <p className="sectionLabel">01 / About</p>
        <div><p className="statement">From auditing listed companies to teaching Year 8–9 mathematics, I bring analytical thinking, cultural fluency and real-world perspective to learning.</p><div className="principles"><span>Clarity</span><span>Curiosity</span><span>Care</span></div></div>
      </section>

      <section className="experience section" id="experience">
        <header className="sectionHeader"><p className="sectionLabel">02 / Experience</p><h2>A career shaped by<br /><em>people and purpose.</em></h2></header>
        <div className="timeline">
          {experience.map((item, index) => <article className="role" key={item.place}><div className="roleIndex">0{index + 1}</div><div className="roleWhen">{item.period}</div><div className="roleBody"><p className="rolePlace">{item.place}</p><h3>{item.role}</h3><p>{item.detail}</p></div></article>)}
        </div>
      </section>

      <section className="education section" id="education">
        <div className="educationIntro"><p className="sectionLabel">03 / Education</p><h2>Always<br /><em>learning.</em></h2><p>My studies connect subject expertise with practical, inclusive teaching.</p></div>
        <div className="studyList">
          <article className="study featured"><span>Current</span><p>Charles Darwin University · Darwin</p><h3>Master of Secondary Teaching</h3><small>Mathematics & Business · 2025—Present</small></article>
          <article className="study"><span>Exchange</span><p>Feng Chia University · Taichung</p><h3>Accounting Department</h3><small>2018—2019</small></article>
          <article className="study"><span>Bachelor</span><p>University of Science and Technology Beijing</p><h3>Administration in Accounting</h3><small>GPA 3.74 / 4.0 · 2016—2020</small></article>
        </div>
      </section>

      <section className="credentials section">
        <p className="sectionLabel">04 / Beyond the classroom</p>
        <div className="credentialGrid"><div><b>Languages</b><p>Mandarin <span>Mother tongue</span></p><p>English <span>C2 level</span></p></div><div><b>Ready to teach</b><div className="tags"><span>LANTITE</span><span>Ochre Card</span><span>First Aid</span><span>CPR</span></div></div><div><b>Based in</b><p>Darwin, Northern Territory</p><p className="muted">Full Australian licence · Own vehicle</p></div></div>
      </section>

      <section className="contact" id="contact"><p className="sectionLabel">05 / Let&apos;s connect</p><h2>Learning starts with<br /><em>a conversation.</em></h2><div className="contactActions"><a className="button light" href="mailto:lihuizhong11543@gmail.com">Email Johanna <span>↗</span></a><a className="download" href="/johanna-li-resume.pdf" download>Download résumé ↓</a></div><footer><span>Johanna (Huizhong) Li</span><a href="tel:+61477835403">+61 477 835 403</a><span>Darwin, Australia</span><a href="#top">Back to top ↑</a></footer></section>
    </main>
  );
}
