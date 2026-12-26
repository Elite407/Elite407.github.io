const ITEMS = [
  {
    when: 'Apr 2025 to now',
    title: 'Deputy Convener, Academic Committee',
    where: 'DA-IICT, Gandhinagar',
    body: 'I represent 2,000+ students to faculty and the Dean on grading, course registration and academic policy.',
  },
  {
    when: 'Dec 2025',
    title: 'Rural Intern',
    where: 'Craft Silicon Foundation India, Ahmedabad',
    body: "Digitized and catalogued 1,000+ books for the NGO's Library Hub, proposed an IoT barcode system to speed up digitization, and supported procurement analysis for science education kits.",
    links: [
      ['Certificate', 'https://drive.google.com/file/d/1Hx7CCuTHYi7zalY4xThuRS1L3mAg5fPK/view?usp=sharing'],
      ['Report', 'https://drive.google.com/file/d/1PH2sTgQvaDDgCGoGb89iOJ9hpmYbG88A/view?usp=sharing'],
    ],
  },
  {
    when: 'Apr 2025',
    title: 'Operations Lead, Tic-Tech-Toe hackathon',
    where: 'DA-IICT',
    body: 'Ran operations for a 200+ participant hackathon: sponsorships, budgeting and the event itself.',
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="experience-h">Experience</h2>
        </div>
        <ol className="timeline">
          {ITEMS.map(item => (
            <li key={item.title}>
              <p className="when">{item.when}</p>
              <div className="what">
                <h3>{item.title}</h3>
                <p className="where">{item.where}</p>
                <p>{item.body}</p>
                {item.links && (
                  <p className="inline-links">
                    {item.links.map(([label, href]) => (
                      <a key={label} href={href} target="_blank" rel="noopener">
                        {label}
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
