export default function ScholarshipShowcaseSite() {
  const projects = [
    {
      title: "Research Poster",
      subtitle: "Modeling Crime using Graph Neural Networks",
      description:
        "Poster accepted at SALA 26. This project compares spatio-temporal statistical models with graph neural network approaches for crime modeling on urban networks.",
      badge: "Research · 2025–present",
      linkLabel: "Open poster",
      href: "https://drive.google.com/file/d/1wAarzs6wcGMNYKjYqMgw6t76hbaNsruZ/view?usp=sharing",
    },
    {
      title: "Ordered Pairs Project",
      subtitle: "A mathematical exploration",
      description:
        "A concise presentation of your work on ordered pairs, the main ideas you explored, and the questions that motivated the project.",
      badge: "Pure mathematics",
      linkLabel: "View project",
      href: "https://drive.google.com/file/d/1xMS1nCjk-oV3TTRq2cozxCtVIn0B8hwJ/view?usp=sharing",
    },
    {
      title: "Graph Theory Web App",
      subtitle: "Interactive Ramsey theory exploration",
      description:
        "A web-based tool to explore graph colorings and detect monochromatic and rainbow structures in complete graphs.",
      badge: "Math + coding",
      linkLabel: "Visit app",
      href: "#",
    },
    {
      title: "CV & Academic Profile",
      subtitle: "Background, awards, and mentoring",
      description:
        "A concise overview of academic preparation, research experience, teaching, outreach, scholarships, and technical skills.",
      badge: "Academic profile",
      linkLabel: "Open CV",
      href: "https://drive.google.com/file/d/1QNDnXezzoM4dNfoOjjFoG-GTXrB3-wnK/view?usp=sharing",
    },
  ];

  const highlights = [
    "Strong academic performance in Mathematics at Escuela Politécnica Nacional",
    "Research interests in probability, discrete mathematics, networks, and learning-related models",
    "Poster accepted at SALA 26 in Quito",
    "Mentor and module developer in STEMHer, supporting high-school women in STEM",
  ];

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background: #f4f7fb;
          color: #14213d;
        }

        a {
          text-decoration: none;
        }

        .page {
          min-height: 100vh;
          background:
            radial-gradient(circle at top left, rgba(79, 70, 229, 0.12), transparent 30%),
            radial-gradient(circle at top right, rgba(14, 165, 233, 0.10), transparent 26%),
            linear-gradient(180deg, #f8fbff 0%, #eef4fb 100%);
        }

        .container {
          width: min(1120px, calc(100% - 32px));
          margin: 0 auto;
        }

        .hero {
          padding: 32px 0 18px;
        }

        .hero-card {
          display: grid;
          grid-template-columns: 1.5fr 0.9fr;
          gap: 24px;
          align-items: stretch;
          background: rgba(255, 255, 255, 0.82);
          border: 1px solid rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border-radius: 28px;
          padding: 34px;
          box-shadow: 0 18px 55px rgba(31, 41, 55, 0.10);
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #4f46e5;
          background: rgba(79, 70, 229, 0.08);
          border: 1px solid rgba(79, 70, 229, 0.14);
          border-radius: 999px;
          padding: 10px 14px;
        }

        .title {
          margin: 18px 0 12px;
          font-size: clamp(2.3rem, 5vw, 4.5rem);
          line-height: 0.96;
          letter-spacing: -0.05em;
          color: #0f172a;
        }

        .subtitle {
          margin: 0;
          max-width: 760px;
          font-size: 1.1rem;
          line-height: 1.75;
          color: #475569;
        }

        .button-row {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 26px;
        }

        .button-primary,
        .button-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 20px;
          border-radius: 16px;
          font-weight: 700;
          font-size: 0.98rem;
          transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
        }

        .button-primary {
          background: linear-gradient(135deg, #2563eb 0%, #4f46e5 100%);
          color: white;
          box-shadow: 0 12px 28px rgba(79, 70, 229, 0.28);
        }

        .button-secondary {
          color: #1e293b;
          background: white;
          border: 1px solid #dbe4f0;
          box-shadow: 0 10px 20px rgba(15, 23, 42, 0.05);
        }

        .button-primary:hover,
        .button-secondary:hover,
        .project-link:hover,
        .contact-chip:hover {
          transform: translateY(-2px);
        }

        .panel {
          background: linear-gradient(180deg, #0f172a 0%, #172554 100%);
          color: white;
          border-radius: 24px;
          padding: 24px;
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.25);
          position: relative;
          overflow: hidden;
        }

        .panel::before {
          content: "";
          position: absolute;
          width: 180px;
          height: 180px;
          right: -50px;
          top: -60px;
          border-radius: 50%;
          background: rgba(96, 165, 250, 0.18);
        }

        .panel h3,
        .section-title,
        .about-title,
        .contact-title {
          letter-spacing: -0.03em;
        }

        .panel-label {
          margin: 0 0 12px;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: #bfdbfe;
        }

        .highlight-list {
          display: grid;
          gap: 12px;
          margin-top: 18px;
        }

        .highlight-item {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.10);
          border-radius: 18px;
          padding: 14px 14px 14px 16px;
          font-size: 0.97rem;
          line-height: 1.6;
          color: #dbeafe;
        }

        .section {
          padding: 26px 0 10px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 18px;
          margin-bottom: 22px;
        }

        .section-kicker {
          margin: 0 0 8px;
          color: #4f46e5;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .section-title {
          margin: 0;
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          color: #0f172a;
        }

        .section-copy {
          margin: 0;
          max-width: 500px;
          line-height: 1.7;
          color: #64748b;
          font-size: 0.98rem;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .project-card {
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(219, 228, 240, 0.9);
          border-radius: 24px;
          padding: 24px;
          box-shadow: 0 14px 34px rgba(15, 23, 42, 0.06);
          transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 42px rgba(37, 99, 235, 0.12);
          border-color: rgba(96, 165, 250, 0.5);
        }

        .project-badge {
          display: inline-block;
          margin-bottom: 12px;
          color: #2563eb;
          font-weight: 700;
          font-size: 0.82rem;
          background: #eff6ff;
          border-radius: 999px;
          padding: 8px 12px;
        }

        .project-title {
          margin: 0;
          font-size: 1.5rem;
          color: #0f172a;
        }

        .project-subtitle {
          margin: 10px 0 0;
          font-size: 1rem;
          font-weight: 600;
          color: #475569;
        }

        .project-description {
          margin: 14px 0 20px;
          font-size: 0.97rem;
          line-height: 1.75;
          color: #64748b;
        }

        .project-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #0f172a;
          color: white;
          padding: 12px 16px;
          border-radius: 14px;
          font-size: 0.95rem;
          font-weight: 700;
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.18);
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }

        .about {
          padding: 42px 0 12px;
        }

        .about-card {
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(219, 228, 240, 0.9);
          border-radius: 28px;
          padding: 30px;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 26px;
          box-shadow: 0 16px 34px rgba(15, 23, 42, 0.06);
        }

        .about-kicker {
          margin: 0 0 10px;
          color: #4f46e5;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .about-title {
          margin: 0;
          font-size: clamp(1.8rem, 3.2vw, 2.7rem);
          color: #0f172a;
        }

        .about-copy {
          margin: 18px 0 0;
          color: #64748b;
          line-height: 1.85;
          font-size: 1rem;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .info-box {
          background: linear-gradient(180deg, #f8fbff 0%, #eef5ff 100%);
          border: 1px solid #d9e7fb;
          border-radius: 20px;
          padding: 18px;
        }

        .info-box h4 {
          margin: 0 0 8px;
          font-size: 1.05rem;
          color: #0f172a;
        }

        .info-box p {
          margin: 0;
          color: #5b6b80;
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .contact {
          padding: 28px 0 44px;
        }

        .contact-card {
          background: linear-gradient(135deg, #111827 0%, #1d4ed8 100%);
          color: white;
          border-radius: 28px;
          padding: 34px;
          box-shadow: 0 24px 56px rgba(29, 78, 216, 0.22);
        }

        .contact-kicker {
          margin: 0 0 10px;
          color: #bfdbfe;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .contact-title {
          margin: 0;
          font-size: clamp(1.8rem, 3vw, 2.7rem);
        }

        .contact-copy {
          max-width: 760px;
          line-height: 1.8;
          color: rgba(255, 255, 255, 0.84);
          font-size: 1rem;
          margin-top: 14px;
        }

        .chip-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 22px;
        }

        .contact-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: white;
          font-size: 0.95rem;
          transition: transform 0.18s ease;
        }

        @media (max-width: 920px) {
          .hero-card,
          .about-card {
            grid-template-columns: 1fr;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .section-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 640px) {
          .hero {
            padding-top: 18px;
          }

          .hero-card,
          .about-card,
          .contact-card {
            padding: 22px;
            border-radius: 22px;
          }

          .info-grid {
            grid-template-columns: 1fr;
          }

          .button-row {
            flex-direction: column;
          }

          .button-primary,
          .button-secondary,
          .project-link {
            width: 100%;
          }
        }
      `}</style>

      <div className="page">
        <section className="hero">
          <div className="container">
            <div className="hero-card">
              <div>
                <div className="eyebrow">Scholarship Portfolio</div>
                <h1 className="title">Camila Fernanda Larreátegui Bolagay</h1>
                <p className="subtitle">
                  Undergraduate Mathematics student interested in probability,
                  discrete structures, graph-based modeling, and mathematical
                  applications connected to real-world systems.
                </p>

                <div className="button-row">
                  <a className="button-primary" href="#work">
                    Explore my work
                  </a>
                  <a className="button-secondary" href="#about">
                    Academic profile
                  </a>
                </div>
              </div>

              <aside className="panel">
                <p className="panel-label">Selected highlights</p>
                <div className="highlight-list">
                  {highlights.map((item) => (
                    <div key={item} className="highlight-item">
                      {item}
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-kicker">Selected work</p>
                <h2 className="section-title">
                  Projects, poster, and interactive mathematical work
                </h2>
              </div>
              <p className="section-copy">
                A compact academic showcase designed for scholarship
                applications. Replace each placeholder with your real poster,
                website, PDF, repository, or portfolio link.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <span className="project-badge">{project.badge}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>
                  <a className="project-link" href={project.href}>
                    {project.linkLabel}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container">
            <div className="about-card">
              <div>
                <p className="about-kicker">About me</p>
                <h2 className="about-title">
                  Mathematics, research, and mentoring
                </h2>
                <p className="about-copy">
                  I am an undergraduate Mathematics student at Escuela
                  Politécnica Nacional in Ecuador. My academic path combines
                  rigorous theoretical training with research interests in
                  graph-based models, probability, discrete mathematics, and
                  mathematical approaches to complex systems.
                </p>
              </div>

              <div className="info-grid">
                <div className="info-box">
                  <h4>Research</h4>
                  <p>
                    Crime modeling with Graph Neural Networks and statistical
                    models; mathematical exploration in graph theory and
                    combinatorial structures.
                  </p>
                </div>
                <div className="info-box">
                  <h4>Teaching</h4>
                  <p>
                    Teaching assistantships in calculus, linear algebra,
                    probability, and statistics, with tutoring and grading
                    support.
                  </p>
                </div>
                <div className="info-box">
                  <h4>Leadership</h4>
                  <p>
                    Mentor and module developer in STEMHer; contributor to
                    mathematics outreach and student support initiatives.
                  </p>
                </div>
                <div className="info-box">
                  <h4>Tools</h4>
                  <p>
                    Python, C++, HTML, LaTeX, GitHub, MATLAB, and visual tools
                    for mathematical communication and academic presentations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact">
          <div className="container">
            <div className="contact-card">
              <p className="contact-kicker">Contact</p>
              <h2 className="contact-title">Thank you for visiting my portfolio</h2>

              <div className="chip-row">
                <span className="contact-chip">camilarreategui@gmail.com</span>
                <span className="contact-chip">Quito, Ecuador</span>
                <span className="contact-chip">English · Spanish · French</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

