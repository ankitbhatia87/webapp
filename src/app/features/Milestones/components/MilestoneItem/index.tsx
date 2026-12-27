"use client";

import { FC, ReactElement } from "react";
import Card from "@/app/components/Card";
import { CardVariant } from "@/app/components/Card/enum";
import GradientText from "@/app/components/GradientText";
import Heading from "@/app/components/Heading";
import { HeadingVariant } from "@/app/components/Heading/enum";
import Reveal from "@/app/components/Reveal";
import Tag from "@/app/components/Tag";
import { TagTone } from "@/app/components/Tag/enum";
import Text from "@/app/components/Text";
import { MilestoneKind, TimelineSide } from "../../enum";
import { MilestoneItemProps } from "./interface";

/**
 * One entry on the timeline. Mobile: a single column beside the left line.
 * From md up the list is a two-column grid: each entry spans two rows and
 * starts one row below the previous one, so entries on alternate sides overlap
 * by about half a card without ever colliding. Career entries get a card and a
 * filled marker; life entries sit on a lighter, dashed panel with a hollow marker.
 */
const MilestoneItem: FC<MilestoneItemProps> = ({ milestone, side, index }: MilestoneItemProps): ReactElement => {
  const { from, to, title, description, tags, kind } = milestone;
  const isCareer = kind === MilestoneKind.Career;
  const isLeft = side === TimelineSide.Left;

  const years = (
    <>
      <time dateTime={String(from)}>{from}</time>
      {to && (
        <>
          {" – "}
          <time dateTime={String(to)}>{to}</time>
        </>
      )}
    </>
  );

  const content = (
    <>
      <p className="pb-2 font-display font-semibold text-2xl leading-none md:text-3xl">
        {isCareer ? <GradientText>{years}</GradientText> : <span className="text-ink-muted">{years}</span>}
      </p>
      <Heading variant={HeadingVariant.Title} as="h3" className="pb-2">
        {title}
      </Heading>
      <Text>{description}</Text>
      <ul className="flex flex-wrap gap-2 pt-4" aria-label="Tags">
        {tags.map((tag) => (
          <li key={tag}>
            <Tag tone={isCareer ? TagTone.Accent : TagTone.Neutral}>{tag}</Tag>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <li
      style={{ gridRowStart: index + 1 }}
      className={`relative md:row-span-2 ${isLeft ? "md:col-start-1" : "md:col-start-2"}`}
    >
      <Reveal distance={60} amount={0.25} className="relative pl-12 md:pl-0">
        <span
          aria-hidden
          className={`absolute left-4 top-7 size-4 -translate-x-1/2 rounded-full ring-4 ring-page-muted ${
            isLeft ? "md:left-auto md:-right-8 md:translate-x-1/2" : "md:-left-8"
          } ${isCareer ? "bg-gradient-to-br from-brignt-orange to-amber-600" : "border-2 border-line-strong bg-surface"}`}
        />
        {isCareer ? (
          <Card variant={CardVariant.Outlined} className="p-6">
            {content}
          </Card>
        ) : (
          <div className="rounded-2xl border border-dashed border-line-strong bg-page-subtle p-6">{content}</div>
        )}
      </Reveal>
    </li>
  );
};

export default MilestoneItem;
