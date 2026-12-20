import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail, FiArrowUpRight } from 'react-icons/fi';
import styles from './portfolio.module.css';

function Landscape() {
  return (
    <svg className={styles.art} viewBox="0 0 960 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor"/>
        </pattern>
        <pattern id="lines" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <path d="M0 0V8" stroke="currentColor" strokeWidth="3"/>
        </pattern>
        <path id="spark" d="M0 -22Q2 -2 17 0Q2 2 0 22Q-2 2 -17 0Q-2 -2 0 -22Z"/>
        <path id="note" d="M0 0v-38l32-9v37h-5v-26L5-30V0Z M5 0a10 7 -20 1 1-20 1a10 7 -20 1 1 20-1M32-10a10 7 -20 1 1-20 1a10 7 -20 1 1 20-1"/>
      </defs>
      <g fill="currentColor">
        <circle cx="173" cy="175" r="95" fill="#e1b978"/>
        <circle cx="173" cy="175" r="95" fill="url(#dots)"/>
        <use href="#spark" transform="translate(85 67) scale(.6)"/>
        <use href="#spark" transform="translate(754 103)"/>
        <use href="#spark" transform="translate(790 69) scale(.45)"/>
        <use href="#spark" transform="translate(350 95) scale(.54)"/>
        <use href="#spark" transform="translate(631 221) scale(.67)"/>
        <use href="#spark" transform="translate(262 208)"/>
        <use href="#note" className={styles.note} transform="translate(304 170) rotate(-17) scale(.76)"/>
        <use href="#note" className={styles.note} transform="translate(630 128) rotate(13)"/>
      </g>
      <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        <path fill="#f7e9cd" d="M-5 225Q90 148 235 241T520 258Q602 308 736 215T970 178V430H-5Z"/>
        <path fill="url(#lines)" d="M960 174Q834 213 826 260T692 326H975Z"/>
        <path fill="#e6c994" d="M-5 190Q51 186 199 265T539 287Q779 213 970 322V430H-5Z"/>
        <path fill="url(#dots)" d="M-5 190Q51 186 199 265T539 287Q779 213 970 322V430H-5Z"/>
        <path fill="#fff5df" d="M-5 354Q210 239 420 309T970 276V430H-5Z"/>
        {Array.from({ length: 10 }, (_, i) =>
          <path key={i} fill="none" strokeWidth={1.6+i*.24} d={`M-5 ${365+i*16} Q194 ${255+i*6} 420 ${323+i*15} T970 ${296+i*12}`}/>)}
        <path fill="currentColor" d="M-4 370Q126 329 256 425H-4ZM633 425Q779 333 969 365V425Z"/>
      </g>
      <ellipse cx="482" cy="342" rx="151" ry="15" fill="currentColor"/>
      <g className={styles.machine} stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="#fff8e9">
        <path fill="#bda67f" d="M398 289v34h155l21-13v-32Z"/>
        <path d="M401 294v27h142v-27Z"/>
        <rect x="381" y="84" width="195" height="219" rx="15" fill="#c6ad84"/>
        <rect x="381" y="84" width="174" height="219" rx="15"/>
        <rect x="398" y="107" width="140" height="125" rx="19" fill="#dac8a6"/>
        <rect x="403" y="113" width="132" height="116" rx="16" fill="currentColor"/>
        <g stroke="#fff8e9" strokeWidth="8">
          <path className={styles.eyes} d="M446 149v19m44-19v19"/>
          <path fill="none" d="M443 189q24 24 50 0"/>
        </g>
        <path d="M469 261h63" strokeWidth="8"/>
        <path d="M405 259v12m9-12v12m9-12v12" strokeWidth="4"/>
        <path fill="none" d="M363 170C353 0 598 0 591 170" strokeWidth="16"/>
        <path fill="none" stroke="#fff8e9" strokeWidth="3" d="M364 145C376 5 575 5 590 145"/>
        {[360,566].map(x=><g key={x}>
          <rect x={x-9} y="149" width="43" height="78" rx="17" fill="currentColor"/>
          <rect x={x-13} y="154" width="29" height="67" rx="13"/>
          <path d={`M${x+1} 171v32`} strokeWidth="4"/>
        </g>)}
        <path fill="none" strokeWidth="5" d="M587 224c0 52 67 21 67 69s-80 46-80 14c0-22 40-22 40 4s-42 30-76 25"/>
        <path d="M383 315h155l24 26v10H354v-10Z"/>
        <path d="M355 341h206m-175-16h149m-154 8h26m101 0h32m-118 0h71" strokeWidth="4"/>
      </g>
    </svg>
  );
}

export default function Home() {
  return <main className={styles.desktop}>
    <div className={styles.window}>
      <header><span aria-hidden="true"/><h1>awurster.com</h1><span aria-hidden="true"/></header>
      <Link href="/tocar" className={styles.project}>
        <div className={styles.scene}><Landscape /></div>
        <div className={styles.row}>
          <svg width="37" height="36" viewBox="0 0 37 36" aria-hidden="true">
            {[8,18,30,14,24,12,6].map((h,i)=><rect key={i} x={i*5.5} y={18-h/2} width="3.5" height={h} fill="currentColor"/>)}
          </svg>
          <strong>Tocar</strong><span>Interactive instrument</span><FiArrowUpRight size={32}/>
        </div>
      </Link>
    </div>
    <nav aria-label="Social and contact">
      <a href="https://www.linkedin.com/in/awurster-sec/" aria-label="LinkedIn" title="LinkedIn"><FaLinkedin/></a>
      <a href="https://github.com/awurster" aria-label="GitHub" title="GitHub"><FaGithub/></a>
      <a href="mailto:contact@awurster.com" aria-label="Contact" title="Contact"><FiMail/></a>
    </nav>
  </main>;
}
