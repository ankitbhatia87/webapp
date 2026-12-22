import { Skill } from "../../interface";

export interface SkillCardProps extends Skill {
  /** 1-based position, shown as a decorative "01"–"04". */
  position: number;
}
