import { useEffect, useState } from 'react';
import CountUp from '../reactbits/CountUp.jsx';
import Note from './Note.jsx';

const P = {
  myslate: ['MySlate', '#work/myslate'],
  retail: ['Retail forecasting', '#work/retail-forecasting'],
  files: ['File distribution', '#work/file-distribution'],
  vault: ['StockVault', '#work/stockvault'],
  sdac: ['sDAC', '#work/sdac'],
  auction: ['TCP auction', '#work/tcp-auction'],
};

const SKILLS = [
  ['Java, Spring Boot, Hibernate', [P.myslate]],
  ['PostgreSQL, PL/pgSQL', [P.vault, P.myslate]],
  ['Python, pandas, LightGBM, SHAP', [P.retail]],
  ['PyTorch', [P.sdac]],
  ['C, POSIX threads and sockets', [P.files, P.auction]],
  ['Gemini, LLM function calling', [P.retail, P.myslate]],
  ['Redis, Caffeine', [P.myslate]],
  ['React, Streamlit', [P.myslate, P.retail]],
  ['k6, JUnit, Mockito', [P.myslate]],
  ['Docker, GitHub Actions', [P.myslate, P.files]],
];

export default function About() {
  const [cf, setCf] = useState(1376);

  useEffect(() => {
    let alive = true;
    fetch('https://codeforces.com/api/user.info?handles=LogicsLord')
      .then(r => r.json())
      .then(j => {
        const max = j?.status === 'OK' ? j.result?.[0]?.maxRating : null;
        if (alive && max) setCf(max);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const roll = { mode: 'roll', duration: 1.4, separator: ',' };

  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="about-h">About</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p className="about-lead">
              I'm from Gandhinagar (he/him). Most of what I enjoy sits where messy real-world data meets code that has
              to keep running.
            </p>
            <p>
              I like working end to end, from features and models down to the layer underneath: concurrency in C, query
              plans in PostgreSQL, and what a system does when the network drops halfway through a transfer.
            </p>

            <h3>Education</h3>
            <ul className="edu">
              <li>
                <b>DA-IICT, B.Tech ICT</b>, Minor in Computational Science (ICT-CS). CPI 8.42, 2024 to now.
              </li>
              <li>
                <b>Cosmos Castle International School</b>, Class 12 (CBSE), 95.5%, 2024.
              </li>
              <li>
                <b>Ahmedabad Public School International</b>, Class 10 (CBSE), 98%, 2022.
              </li>
            </ul>
          </div>

          <div className="skills">
            <h3>Skills, and where I've used them</h3>
            <table className="skills-table">
              <tbody>
                {SKILLS.map(([skill, where]) => (
                  <tr key={skill}>
                    <th scope="row">{skill}</th>
                    <td>
                      {where.map(([label, href], i) => (
                        <span key={label}>
                          {i > 0 && ', '}
                          <a href={href}>{label}</a>
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="coursework">
              Coursework: algorithms, databases, operating systems, object-oriented programming, linear algebra,
              probability and statistics.
            </p>
          </div>
        </div>

        <h3 className="results-h">Competitive programming and exams</h3>
        <div className="results-wrap">
        <dl className="results">
          <div>
            <dt>
              <a href="https://codeforces.com/profile/LogicsLord" target="_blank" rel="noopener">
                Codeforces
              </a>
              , max rating
            </dt>
            <dd>
              <CountUp key={cf} to={cf} {...roll} />
            </dd>
          </div>
          <div>
            <dt>
              <a href="https://leetcode.com/u/LogicsLord/" target="_blank" rel="noopener">
                LeetCode
              </a>
              , max contest rating
            </dt>
            <dd>
              <CountUp to={1719} {...roll} />
            </dd>
          </div>
          <div>
            <dt>JEE Main 2024, percentile</dt>
            <dd>
              <CountUp to={99.8} decimals={2} {...roll} />
            </dd>
          </div>
          <div>
            <dt>JEE Advanced 2024, all-India rank</dt>
            <dd>
              <CountUp to={5878} {...roll} />
            </dd>
          </div>
          <div>
            <dt>
              <a href="https://drive.google.com/file/d/1qayCf0h9oPY11aAWRVLm5PR8qCZGd3ld/view?usp=sharing" target="_blank" rel="noopener">
                NSEP 2022
              </a>
              , physics
            </dt>
            <dd>Top 1%</dd>
          </div>
          <div>
            <dt>
              <a href="https://drive.google.com/file/d/1rxQDm0Tudib3uI-H10TfTX-2wkTZ9OZy/view?usp=sharing" target="_blank" rel="noopener">
                NSEA 2022
              </a>
              , astronomy rank
            </dt>
            <dd>250 of 13,201</dd>
          </div>
          <div>
            <dt>INAO 2023, astronomy</dt>
            <dd>National stage</dd>
          </div>
        </dl>
        <Note className="note-cf" arrow="down-left">
          this one is pulled live from the Codeforces API
        </Note>
        </div>
      </div>
    </section>
  );
}
