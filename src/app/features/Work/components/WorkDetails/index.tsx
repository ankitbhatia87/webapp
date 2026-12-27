import { FC, ReactElement } from "react";
import Eyebrow from "@/app/components/Eyebrow";
import Tag from "@/app/components/Tag";
import { TagTone } from "@/app/components/Tag/enum";
import Text from "@/app/components/Text";
import { WorkDetailsProps } from "./interface";

/**
 * A project's details: sector, title, summary, period, role and focus
 * tags. The title is a styled paragraph, not a heading: the project's h3 is the
 * company name on its visual card.
 */
const WorkDetails: FC<WorkDetailsProps> = ({ highlight, className = "" }: WorkDetailsProps): ReactElement => (
  <div className={className}>
    <Eyebrow className="pb-3">{highlight.sector}</Eyebrow>
    <p className="pb-3 font-poppinsMedium text-xl text-ink xl:text-2xl">{highlight.title}</p>
    <Text>{highlight.summary}</Text>
    <dl className="my-5 grid grid-cols-2 gap-4 border-y border-line py-4">
      <div>
        <dt className="text-xs uppercase tracking-wider text-ink-muted">Period</dt>
        <dd className="pt-1 font-poppinsMedium text-ink">{highlight.period}</dd>
      </div>
      <div>
        <dt className="text-xs uppercase tracking-wider text-ink-muted">Role</dt>
        <dd className="pt-1 font-poppinsMedium text-ink">{highlight.role}</dd>
      </div>
    </dl>
    <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
      {highlight.focus.map((area) => (
        <li key={area}>
          <Tag tone={TagTone.Neutral}>{area}</Tag>
        </li>
      ))}
    </ul>
  </div>
);

export default WorkDetails;
