import { Mail, MapPin } from "lucide-react";
import { CursorCharacter } from "./components/CursorCharacter";
import { site } from "./lib/site-content";

const LEVELS = ["", "了解", "会用", "熟练", "精通", "专家"];

// lucide v1 移除了品牌图标，GitHub 标志用内联 SVG
function GithubMark({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      {/* Simple Icons - GitHub（Octicons 路径在 Chrome 会因连续数字报错） */}
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="starfield relative min-h-screen overflow-x-hidden">
      <CursorCharacter />

      {/* 导航 */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-edge bg-void/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="font-mono text-sm tracking-tight text-ink">{site.name}</span>
          <ul className="flex gap-6 text-sm text-ink-dim">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a className="transition-colors hover:text-ice" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="flex min-h-[86vh] flex-col justify-center pt-24">
          <p className="mb-5 font-mono text-xs tracking-[0.2em] text-ice/80 uppercase">
            {site.availability}
          </p>
          <h1 className="max-w-3xl text-[clamp(2.75rem,9vw,7rem)] leading-[0.92] font-semibold tracking-[-0.04em]">
            {site.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-dim">{site.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              className="rounded-lg border border-edge px-5 py-2.5 text-sm transition-colors hover:border-ice/60 hover:text-ice"
              href="#projects"
            >
              看项目
            </a>
            <a
              className="rounded-lg bg-ink px-5 py-2.5 text-sm text-void transition-opacity hover:opacity-85"
              href="#contact"
            >
              联系我
            </a>
          </div>
        </section>

        {/* About */}
        <section className="border-t border-edge py-24" id="about">
          <h2 className="font-mono text-xs tracking-[0.2em] text-ink-dim uppercase">01 / 关于</h2>
          <p className="mt-8 max-w-2xl text-2xl leading-relaxed text-ink/90">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-ink-dim">
            <span className="flex items-center gap-2">
              <MapPin size={15} /> {site.location}
            </span>
            <a
              className="flex items-center gap-2 transition-colors hover:text-ice"
              href={site.github}
            >
              <GithubMark /> GitHub
            </a>
            <a
              className="flex items-center gap-2 transition-colors hover:text-ice"
              href={`mailto:${site.email}`}
            >
              <Mail size={15} /> {site.email}
            </a>
          </div>
        </section>

        {/* Skills */}
        <section className="border-t border-edge py-24" id="skills">
          <h2 className="font-mono text-xs tracking-[0.2em] text-ink-dim uppercase">02 / 技能</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {site.skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm text-ink">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="text-ink/85">{item.name}</span>
                        <span className="font-mono text-xs text-ink-dim">{LEVELS[item.level]}</span>
                      </div>
                      <div className="mt-1.5 h-px w-full bg-edge">
                        <div
                          className="h-px bg-ice/70"
                          style={{ width: `${(item.level / 5) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="border-t border-edge py-24" id="projects">
          <h2 className="font-mono text-xs tracking-[0.2em] text-ink-dim uppercase">03 / 项目</h2>
          <div className="mt-10 space-y-4">
            {site.projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-xl border border-edge bg-surface/60 p-6 transition-[border-color,transform] duration-200 hover:translate-x-1.5 hover:border-ice/40"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-xl font-medium">{project.title}</h3>
                  {project.highlight ? (
                    <span className="font-mono text-xs text-ice/80">featured</span>
                  ) : null}
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-dim">
                  {project.summary}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-edge px-2.5 py-0.5 font-mono text-xs text-ink-dim"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.repo ? (
                    <a
                      className="font-mono text-xs text-ink-dim transition-colors hover:text-ice"
                      href={project.repo}
                    >
                      GitHub ↗
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="border-t border-edge py-24" id="experience">
          <h2 className="font-mono text-xs tracking-[0.2em] text-ink-dim uppercase">04 / 经历</h2>
          <ol className="mt-10 space-y-8 border-l border-edge pl-6">
            {site.timeline.map((item) => (
              <li key={item.title}>
                <p className="font-mono text-xs text-ice/70">{item.period}</p>
                <p className="mt-1.5 text-lg">{item.title}</p>
                <p className="mt-1 text-sm text-ink-dim">{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section className="border-t border-edge py-24" id="contact">
          <h2 className="font-mono text-xs tracking-[0.2em] text-ink-dim uppercase">05 / 联系</h2>
          <p className="mt-8 text-[clamp(2rem,5vw,3.5rem)] leading-tight font-medium tracking-tight">
            有想法？聊聊。
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <a
              className="text-ice underline-offset-4 hover:underline"
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            <a
              className="text-ink-dim underline-offset-4 hover:text-ice hover:underline"
              href={site.github}
            >
              GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-edge py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 font-mono text-xs text-ink-dim">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>Built with React · Tailwind</span>
        </div>
      </footer>
    </div>
  );
}
