import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { CursorCharacter } from "./components/CursorCharacter";
import { GlassNav } from "./components/GlassNav";
import { HeroVisual } from "./components/HeroVisual";
import { JellyPanel } from "./components/JellyPanel";
import { ProjectCard } from "./components/ProjectCard";
import { Reveal } from "./components/Reveal";
import { SectionHeader } from "./components/SectionHeader";
import { SkillDeck } from "./components/SkillDeck";
import { site } from "./lib/site-content";

interface GithubMarkProps {
  size?: number;
}

// lucide 不包含品牌图标，GitHub 使用简洁的官方轮廓路径。
function GithubMark({ size = 16 }: GithubMarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="site-shell">
      <CursorCharacter />
      <GlassNav name={site.name} nav={site.nav} email={site.email} />

      <main>
        <section className="hero-section" id="about" aria-label="关于我">
          <div className="page-shell hero-grid">
            <Reveal className="hero-copy">
              <h1>
                <span className="hero-name">{site.name}</span>
                <span className="hero-romanized">{site.romanizedName}</span>
              </h1>
              <p className="hero-role">{site.role}</p>
              <p className="hero-tagline">{site.tagline}</p>

              <div className="hero-actions">
                <a className="button button--solid" href="#projects">
                  查看项目
                  <ArrowDownRight aria-hidden="true" size={17} strokeWidth={1.5} />
                </a>
                <a className="button button--glass" href={`mailto:${site.email}`}>
                  发送邮件
                  <Mail aria-hidden="true" size={16} strokeWidth={1.5} />
                </a>
              </div>
            </Reveal>

            <Reveal className="hero-visual-wrap" delay={120}>
              <HeroVisual />
            </Reveal>
          </div>

          <div className="page-shell hero-meta">
            <span className="hero-meta-line" aria-hidden="true" />
            <span>
              <MapPin aria-hidden="true" size={14} strokeWidth={1.5} />
              {site.location}
            </span>
            <span>{site.availability}</span>
            <span className="hero-meta-scroll">向下浏览</span>
          </div>
        </section>

        <section className="page-section about-section" aria-labelledby="about-heading">
          <div className="page-shell">
            <SectionHeader
              id="about-heading"
              index="01"
              title="关于我"
              description="个人基本信息与工作方式。先保留结构，再逐步替换为真实内容。"
            />

            <div className="about-layout">
              <Reveal className="about-statement-wrap">
                <p className="about-statement">{site.intro}</p>
                <ul className="principles-list" aria-label="工作原则">
                  {site.principles.map((principle, index) => (
                    <li key={principle}>
                      <span aria-hidden="true">0{index + 1}</span>
                      <p>{principle}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={100}>
                <JellyPanel className="profile-panel">
                  <div className="profile-topline">
                    <span>PROFILE / 2026</span>
                    <span>AVAILABLE</span>
                  </div>
                  <dl className="profile-list">
                    {site.profile.map((item) => (
                      <div key={item.label}>
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="profile-contact">
                    <a href={`mailto:${site.email}`}>
                      <Mail aria-hidden="true" size={15} strokeWidth={1.5} />
                      {site.email}
                    </a>
                    <a href={site.github} target="_blank" rel="noreferrer">
                      <GithubMark />
                      GitHub
                    </a>
                  </div>
                </JellyPanel>
              </Reveal>
            </div>

            <Reveal className="honors-block" delay={120}>
              <div className="honors-heading">
                <span>HONORS / AWARDS</span>
                <h3>荣誉与奖项</h3>
              </div>
              <ul className="honors-list" aria-label="荣誉与奖项">
                {site.honors.map((honor, index) => (
                  <li key={honor.title}>
                    <span className="honor-index" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div>
                      <span className="honor-kind">{honor.kind}</span>
                      <h4>{honor.title}</h4>
                      <p>{honor.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section
          className="page-section projects-section"
          id="projects"
          aria-labelledby="projects-heading"
        >
          <div className="page-shell">
            <SectionHeader
              id="projects-heading"
              index="02"
              title="项目经历"
              description="用问题、判断和结果组织项目，而不只是罗列技术名称。"
            />

            <div className="project-list">
              {site.projects.map((project, index) => (
                <Reveal key={project.title} delay={index * 70}>
                  <ProjectCard project={project} index={index} />
                </Reveal>
              ))}
            </div>

            <Reveal className="experience-block" delay={80}>
              <div className="experience-heading">
                <span>ENGINEERING TRACE</span>
                <h3>工程轨迹</h3>
                <p>教育、团队和项目经历可以在这里形成连续的时间线。</p>
              </div>
              <ol className="timeline-list">
                {site.timeline.map((item) => (
                  <li key={item.title}>
                    <span className="timeline-period">{item.period}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section
          className="page-section skills-section"
          id="skills"
          aria-labelledby="skills-heading"
        >
          <div className="page-shell">
            <SectionHeader
              id="skills-heading"
              index="03"
              title="技能栈"
              description="技能等级是当前示例数据，接入真实评估后可以直接替换展示。"
            />

            <Reveal>
              <SkillDeck groups={site.skillGroups} />
            </Reveal>

            <Reveal className="skills-footnote" delay={100}>
              <span className="skills-footnote-icon" aria-hidden="true">
                ◎
              </span>
              <p>
                我更关心工具背后的判断：什么时候抽象、什么时候拆解，以及如何用测试和指标证明它真的更好。
              </p>
            </Reveal>
          </div>
        </section>

        <section
          className="page-section future-section"
          id="future"
          aria-labelledby="future-heading"
        >
          <div className="page-shell">
            <SectionHeader
              id="future-heading"
              index="04"
              title="未来规划"
              description="短期的训练目标、长期的方向，以及希望参与解决的问题。"
            />

            <Reveal className="future-statement">
              <p>{site.futureStatement}</p>
            </Reveal>

            <div className="goal-list">
              {site.futureGoals.map((goal, index) => (
                <Reveal key={goal.title} delay={index * 80}>
                  <article className="goal-row">
                    <span className="goal-horizon">{goal.horizon}</span>
                    <h4>{goal.title}</h4>
                    <p>{goal.description}</p>
                    <span className="goal-index" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="contact-wrap">
              <JellyPanel className="contact-panel">
                <div>
                  <p className="contact-kicker">有合适的团队或项目？</p>
                  <h3>让想法先发生，再让它变清楚。</h3>
                </div>
                <div className="contact-actions">
                  <a className="button button--solid" href={`mailto:${site.email}`}>
                    {site.email}
                    <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.5} />
                  </a>
                  <a className="contact-github" href={site.github} target="_blank" rel="noreferrer">
                    <GithubMark />
                    GitHub
                  </a>
                </div>
              </JellyPanel>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>React · Vite · Tailwind CSS</p>
          <a href="#about">
            回到顶部
            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.5} />
          </a>
        </div>
      </footer>
    </div>
  );
}
