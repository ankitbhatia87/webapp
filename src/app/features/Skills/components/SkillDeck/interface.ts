import { RefObject } from "react";
import { Skill } from "../../interface";

export interface SkillDeckProps {
  skills: Skill[];
  /**
   * The section's content wrapper (directly inside its top padding). The deal
   * is tied to this element's position rather than the card row's, so it has
   * finished by the time the section reaches the top of the screen, which is
   * where the menu links land.
   */
  scrollTarget: RefObject<HTMLElement | null>;
}
