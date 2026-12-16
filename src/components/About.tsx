const skillGroups = [
  { label: '.NET', items: ['C#', 'ASP.NET Core', 'Blazor', 'SignalR', 'EF Core', 'WPF / MVVM'] },
  { label: 'Web & mobile', items: ['TypeScript', 'React', 'Next.js', 'React Native', 'Node.js', 'FastAPI'] },
  { label: 'Data', items: ['SQL', 'PostgreSQL', 'Drizzle ORM', 'MongoDB', 'SQLite'] },
  { label: 'AI / LLM', items: ['Anthropic API', 'OpenAI API', 'Structured Outputs', 'PyTorch', 'Whisper'] },
  { label: 'Quality & ops', items: ['Vitest', 'pytest', 'End-to-end tests', 'Docker', 'Git', 'CI/CD'] },
];

const experience = [
  {
    period: 'Jun 2026 – present',
    role: 'Full-Stack Developer & CTO',
    place: 'Vanirix, early-stage startup',
  },
  {
    period: '2026 – present',
    role: 'Co-Founder',
    place: 'Unseen Worlds Unveiled, indie game studio',
  },
  {
    period: 'Aug – Dec 2025 · Feb – May 2026',
    role: 'Full-Stack Developer, LIA internship ×2',
    place: 'Podmanager.AI',
  },
  {
    period: '2024 – 2026',
    role: 'YH, Software Development with AI',
    place: 'NBI/Handelsakademin, Halmstad · VG in every course',
  },
  {
    period: '2023',
    role: 'Warehouse Worker & Picker',
    place: 'Enyroom AB, Halmstad',
  },
  {
    period: '2019 – 2020',
    role: 'Mechanic',
    place: 'Göstorps Nissan Bil AB, Laholm',
  },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section__head">
          <span className="section__eyebrow">About</span>
          <h2 className="section__title">A developer with a hands-on past.</h2>
        </div>

        <div className="about__grid">
          <div className="about__text">
            <p>
              I'm a full-stack developer in Halmstad. In 2026 I completed a two-year
              YH programme in Software Development with AI specialisation at
              NBI/Handelsakademin, with the highest grade (VG) in every course, and
              did two internship periods as a full-stack developer at Podmanager.AI.
            </p>
            <p>
              Most of what I build is end to end: data model, API, UI, tests and
              deployment. At Vanirix, an early-stage startup where I'm Full-Stack
              Developer and CTO, I built vanirix.com and lead Vanirix Orbital
              Command, a platform with 25+ tools for SEO, analytics and BI on
              Next.js, TypeScript, PostgreSQL and the Anthropic API.
            </p>
            <p>
              Before software I worked as a mechanic and in a warehouse. That is where
              my way of working comes from: find the root cause, fix it, and verify
              that it actually works. It is also why my projects ship with tests.
            </p>

            <div className="about__skills">
              <h3>What I work with</h3>
              <dl className="about__skill-groups">
                {skillGroups.map((g) => (
                  <div key={g.label}>
                    <dt>{g.label}</dt>
                    <dd>
                      <ul>
                        {g.items.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <aside className="about__timeline">
            <h3>Experience &amp; education</h3>
            <ol>
              {experience.map((e) => (
                <li key={`${e.period}-${e.place}`}>
                  <span className="about__period">{e.period}</span>
                  <strong>{e.role}</strong>
                  <span className="about__place">{e.place}</span>
                </li>
              ))}
            </ol>
            <a href="/Sebastian_Larsson_CV.pdf" className="about__cv" download>
              Download full CV (PDF)
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
