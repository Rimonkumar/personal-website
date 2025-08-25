const PROJECTS = [
  {
    title: 'Portfolio Website',
    desc: 'Personal portfolio built with React, Vite and Tailwind.',
    tech: ['React', 'Tailwind', 'Vite'],
    live: 'https://example.com',
    github: 'https://github.com/username/portfolio'
  },
  {
    title: 'E‑commerce App',
    desc: 'Feature-rich demo with cart & checkout flows.',
    tech: ['React', 'Node', 'Stripe'],
    live: '#',
    github: '#'
  },
  {
    title: 'Blog Engine',
    desc: 'Markdown-powered blog with tags and search.',
    tech: ['React', 'Vite'],
    live: '#',
    github: '#'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold text-center">Projects</h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mt-2">
          Selected work. More on my GitHub.
        </p>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <article key={p.title} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-soft flex flex-col">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-800 mb-4" />
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300 flex-1">{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {p.tech.map(t => (
                  <span key={t} className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">{t}</span>
                ))}
              </div>
              <div className="mt-4 flex gap-4">
                <a className="font-semibold hover:underline" href={p.live} target="_blank" rel="noreferrer">Live</a>
                <a className="font-semibold hover:underline" href={p.github} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
