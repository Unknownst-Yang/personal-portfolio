import type { KeyboardEvent } from "react";
import { useState } from "react";
import type { SkillGroup } from "../lib/site-content";
import { JellyPanel } from "./JellyPanel";

interface SkillDeckProps {
  groups: SkillGroup[];
}

const LEVELS = ["", "了解", "使用过", "掌握", "熟悉", "熟练应用"];

export function SkillDeck({ groups }: SkillDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeGroup = groups[activeIndex] ?? groups[0];

  if (!activeGroup) return null;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();

    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (index + direction + groups.length) % groups.length;
    setActiveIndex(nextIndex);
    document.getElementById(`skill-tab-${groups[nextIndex]?.title}`)?.focus();
  }

  return (
    <div className="skill-deck">
      <div className="skill-tabs" role="tablist" aria-label="技能分类">
        {groups.map((group, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={group.title}
              type="button"
              id={`skill-tab-${group.title}`}
              className="skill-tab"
              role="tab"
              aria-selected={isActive}
              aria-controls="skill-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className="skill-tab-index" aria-hidden="true">
                0{index + 1}
              </span>
              <span>{group.title}</span>
            </button>
          );
        })}
      </div>

      <JellyPanel className="skill-panel" testId="skill-panel">
        <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${activeGroup.title}`}>
          <p className="skill-summary">{activeGroup.summary}</p>
          <ul className="skill-list">
            {activeGroup.items.map((item) => (
              <li className="skill-row" key={item.name}>
                <div className="skill-row-main">
                  <span className="skill-name">{item.name}</span>
                  <span className="skill-level">{LEVELS[item.level] ?? "持续学习"}</span>
                </div>
                <p>{item.note}</p>
                <progress
                  className="skill-meter"
                  aria-label={`${item.name} 熟练度`}
                  max={5}
                  value={item.level}
                />
              </li>
            ))}
          </ul>
        </div>
      </JellyPanel>
    </div>
  );
}
