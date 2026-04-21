export default function PortfolioSite() {
  const projects = [
    {
      title: "Out The Kitchen Season 2",
      role: "VFX Coordinator",
      studio: "Marvel Studios",
      summary:
        "Coordinated vendor communication, reviews, notes distribution, and shot tracking across a large multi-vendor VFX workflow.",
      highlights: [
        "Managed 500+ VFX shots across multiple vendors",
        "Supported creative reviews, editorial coordination, and delivery tracking",
        "Maintained clear communication between production, editorial, and vendors",
      ],
    },
    {
      title: "Whalefall",
      role: "Assistant VFX Coordinator",
      studio: "20th Century Studios",
      summary:
        "Helped organize fast-moving VFX production workflows, track assets and versions, and support team communication across departments.",
      highlights: [
        "Tracked status, versions, and internal follow-up items",
        "Supported review sessions and production documentation",
        "Helped keep schedules and information flow organized",
      ],
    },
    {
      title: "Captain America: Brave New World",
      role: "VFX Coordinator",
      studio: "Marvel Studios",
      summary:
        "Supported VFX shot management, vendor coordination, and database-driven tracking for complex show workflows.",
      highlights: [
        "Coordinated with vendors including Cantina and Crafty Apes",
        "Tracked shots and progress through database systems",
        "Helped keep production materials accurate and current",
      ],
    },
  ];

  const skills = [
    "VFX Coordination",
    "Production Tracking",
    "Vendor Communication",
    "Review Sessions",
    "ShotGrid",
    "CineSync",
    "Autodesk RV",
    "Aspera",
    "Editorial Support",
    "Post Workflows",
    "Cross-Team Communication",
    "Project Organization",
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 lg:px-12">
        <header className="sticky top-0 z-20 mb-10 rounded-3xl border border-white/10 bg-neutral-950/80 px-5 py-4 backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/50">Portfolio</p>
              <h1 className="text-2xl font-semibold md:text-3xl">Ed Lopez Miranda</h1>
            </div>
            <nav className="flex flex-wrap gap-3 text-sm text-white/70">
              <a href="#about" className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/5">About</a>
              <a href="#projects" className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/5">Projects</a>
              <a href="#skills" className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/5">Skills</a>
              <a href="#contact" className="rounded-full border border-white/10 px-4 py-2 hover:bg-white/5">Contact</a>
            </nav>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-stretch">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-neutral-900 to-neutral-950 p-8 shadow-2xl shadow-black/20 md:p-10">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-cyan-300/70">VFX Production • Portfolio Site</p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
              I help keep complex creative workflows organized, accurate, and moving.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              I am a VFX coordinator with studio and production experience across Marvel Studios, 20th Century Studios, Apple, and Warner Bros. Discovery. My work focuses on supporting artists, vendors, editorial, and internal teams so projects stay clear, trackable, and on schedule.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.01]"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/5"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-white/45">What I do</p>
              <div className="mt-4 space-y-4 text-sm text-white/80">
                <div>
                  <p className="font-medium text-white">Production Coordination</p>
                  <p className="text-white/60">Tracking, scheduling, notes, deliveries, and communication.</p>
                </div>
                <div>
                  <p className="font-medium text-white">Review Support</p>
                  <p className="text-white/60">Creative reviews, editorial alignment, and follow-through.</p>
                </div>
                <div>
                  <p className="font-medium text-white">Vendor Workflows</p>
                  <p className="text-white/60">Clear handoff, organized status updates, and dependable follow-up.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/75">Interview Note</p>
              <p className="mt-3 text-sm leading-6 text-cyan-50/90">
                This site is intentionally clean and simple so the focus stays on experience, communication style, and production workflow strengths.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="mt-20 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <p className="text-sm uppercase tracking-[0.2em] text-white/45">About</p>
            <h3 className="mt-3 text-3xl font-semibold">A reliable production partner for creative teams.</h3>
          </div>
          <div className="lg:col-span-2 rounded-[2rem] border border-white/10 bg-white/5 p-7 text-white/75">
            <p className="leading-7">
              My background is in VFX coordination and production support for fast-paced studio projects. I am strongest at keeping moving parts organized, communicating clearly across departments, and making sure creative and technical teams have the information they need when they need it.
            </p>
            <p className="mt-4 leading-7">
              I work well in environments that require precision, responsiveness, and strong follow-through. Whether I am tracking shots, preparing review materials, managing notes, or coordinating with vendors, I focus on clarity, accountability, and momentum.
            </p>
          </div>
        </section>

        <section id="projects" className="mt-20">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/45">Selected Work</p>
              <h3 className="mt-2 text-3xl font-semibold">Projects</h3>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-white/55">
              Replace, reorder, or expand these cards depending on the role you are interviewing for.
            </p>
          </div>

          <div className="grid gap-6">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/6 to-white/[0.03] p-7 shadow-lg shadow-black/10"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h4 className="text-2xl font-semibold">{project.title}</h4>
                    <p className="mt-2 text-sm text-white/60">
                      {project.role} • {project.studio}
                    </p>
                  </div>
                  <div className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/50">
                    Production Workflow
                  </div>
                </div>
                <p className="mt-5 max-w-3xl text-white/75">{project.summary}</p>
                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {project.highlights.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/75">
                      {item}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="mt-20 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/45">Skills</p>
            <h3 className="mt-3 text-3xl font-semibold">Tools and strengths</h3>
            <p className="mt-4 max-w-xl leading-7 text-white/65">
              This section can be tailored quickly depending on whether the interview leans more toward production, operations, post, or creative coordination.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7">
            <p className="text-sm uppercase tracking-[0.2em] text-white/45">Why me</p>
            <h3 className="mt-3 text-2xl font-semibold">What I bring to a team</h3>
            <div className="mt-5 space-y-4 text-sm leading-7 text-white/75">
              <p>I support high-volume creative work without losing track of details.</p>
              <p>I communicate clearly with artists, producers, editorial, and executives.</p>
              <p>I help build trust by being organized, responsive, and calm under pressure.</p>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-fuchsia-500/10 to-cyan-500/10 p-7">
            <p className="text-sm uppercase tracking-[0.2em] text-white/45">Optional Additions</p>
            <h3 className="mt-3 text-2xl font-semibold">Easy upgrades before the interview</h3>
            <div className="mt-5 space-y-3 text-sm text-white/75">
              <p>Add project thumbnails or stills.</p>
              <p>Add a downloadable resume button.</p>
              <p>Add a short case study for one standout project.</p>
              <p>Add a short note about your workflow philosophy.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-20 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-white/45">Contact</p>
          <h3 className="mt-3 text-3xl font-semibold">Let’s connect</h3>
          <p className="mx-auto mt-4 max-w-2xl text-white/65">
            Replace the placeholders below with your current contact details, LinkedIn, portfolio links, or resume download.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
            <a href="mailto:youremail@example.com" className="rounded-full border border-white/10 px-4 py-2 text-white/80 hover:bg-white/5">
              youremail@example.com
            </a>
            <a href="https://www.linkedin.com" className="rounded-full border border-white/10 px-4 py-2 text-white/80 hover:bg-white/5">
              LinkedIn
            </a>
            <a href="#" className="rounded-full border border-white/10 px-4 py-2 text-white/80 hover:bg-white/5">
              Resume PDF
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
