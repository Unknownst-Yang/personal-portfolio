import { Mail } from "lucide-react";
import { useEffect, useState } from "react";
import type { NavigationItem } from "../lib/site-content";

interface GlassNavProps {
  name: string;
  nav: NavigationItem[];
  email: string;
}

export function GlassNav({ name, nav, email }: GlassNavProps) {
  const [activeSection, setActiveSection] = useState(nav[0]?.id ?? "about");

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    // 用交叉比例判断当前章节，避免滚动事件里持续读取布局造成抖动。
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
          .at(0);

        if (current?.target.id) {
          setActiveSection(current.target.id as NavigationItem["id"]);
        }
      },
      {
        rootMargin: "-24% 0px -58% 0px",
        threshold: [0.05, 0.25, 0.5, 0.75],
      },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [nav]);

  return (
    <header className="site-header">
      <div className="glass-shell nav-shell">
        <a className="brand-mark" href="#about" aria-label={`${name}，返回关于我`}>
          <span className="brand-glyph" aria-hidden="true">
            YN
          </span>
          <span className="brand-name">{name}</span>
        </a>

        <nav aria-label="主要导航">
          <ul className="nav-list">
            {nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    className="nav-link"
                    href={`#${item.id}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span className="nav-index" aria-hidden="true">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a className="nav-mail" href={`mailto:${email}`} aria-label={`发送邮件至 ${email}`}>
          <Mail aria-hidden="true" size={16} strokeWidth={1.6} />
        </a>
      </div>
    </header>
  );
}
