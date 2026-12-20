import Link from 'next/link';
import styles from './resume.module.css';
import ResumeRequest from './ResumeRequest';

const roles = [
  ['Urban Sports Club (Wellhub)', 'Director of Cyber Security and IT (CISO)', '2025–present', 'Lead IT and security at a leading European fitness and wellness platform, including integration with Wellhub, executive reporting, customer assurance, and security and compliance programs.'],
  ['Personio', 'Security Operations Manager', '2021–2025', 'Built the security operations team, launched the Trust Center, and established 24/7 incident response, cloud monitoring and zero trust access.'],
  ['Fintech', 'Security Team Lead', '2020–2021', 'Built security operations capabilities, introduced incident management, and helped roll out endpoint protection.'],
  ['HelloFresh', 'Head of Security', '2020', 'Grew the global security team and launched secure development and vulnerability management programs.'],
  ['Atlassian', 'Security Intelligence Lead', '2014–2020', 'Led detection and response in Asia Pacific and Japan, helping scale the global team and establish threat hunting and incident response.'],
  ['Cisco', 'Security Engineer', '2007–2014', 'Advised enterprise clients on network security and built Cisco Cyber Range to train security operations teams.'],
];

export default function Home() {
  return <main className={styles.page}><div className={styles.wrap}>
    <header className={styles.top}>
      <span>Barcelona, Spain</span>
      <nav aria-label="Primary">
        <a href="#experience">Experience</a>
        <Link href="/tocar">Tocar ↗</Link>
      </nav>
    </header>
    <section className={styles.hero} aria-labelledby="name">
      <p className={styles.eyebrow}>Cybersecurity &amp; IT executive</p>
      <h1 id="name">Andrew Wurster</h1>
      <p className={styles.intro}>I build security teams and help companies make good decisions about risk. Based in Barcelona, I lead IT and security at Urban Sports Club.</p>
      <div className={styles.links}>
        <a href="#resume">Request my résumé</a>
        <a href="https://www.linkedin.com/in/awurster-sec/">LinkedIn ↗</a>
        <a href="https://github.com/awurster">GitHub ↗</a>
      </div>
    </section>
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol className={styles.roles}>
        {roles.map(([company, title, dates, description]) => <li key={company}>
          <div className={styles.roleTitle}><h3>{company}</h3><span>{dates}</span></div>
          <p className={styles.job}>{title}</p>
          <p>{description}</p>
        </li>)}
      </ol>
    </section>
    <section className={styles.section} aria-labelledby="community">
      <h2 id="community">Speaking &amp; community</h2>
      <p>I organize Barcelona Cybersecurity, participate in the OWASP community, and lead workshops, hackathons and capture-the-flag events. I also advise startup founders on security strategy, vendor decisions and team development.</p>
    </section>
    <ResumeRequest />
    <footer className={styles.footer}><span>Andrew Wurster</span><Link href="/tocar">Play the instrument ↗</Link></footer>
  </div></main>;
}
