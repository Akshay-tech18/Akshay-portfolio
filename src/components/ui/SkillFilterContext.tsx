"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface SkillFilterContextValue {
  activeSkill: string | null;
  setActiveSkill: (skill: string | null) => void;
}

const SkillFilterContext = createContext<SkillFilterContextValue>({
  activeSkill: null,
  setActiveSkill: () => {},
});

/**
 * Shares the currently hovered/selected skill across Skills and Projects
 * so users can visually trace which projects use each technology.
 */
export function SkillFilterProvider({ children }: { children: ReactNode }) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <SkillFilterContext.Provider value={{ activeSkill, setActiveSkill }}>
      {children}
    </SkillFilterContext.Provider>
  );
}

export function useSkillFilter() {
  return useContext(SkillFilterContext);
}
