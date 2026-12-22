"use client";

import { FC, ReactElement } from "react";
import Card from "@/app/components/Card";
import { CardVariant } from "@/app/components/Card/enum";
import GradientText from "@/app/components/GradientText";
import Heading from "@/app/components/Heading";
import { HeadingVariant } from "@/app/components/Heading/enum";
import Reveal from "@/app/components/Reveal";
import { RevealElement } from "@/app/components/Reveal/enum";
import Tag from "@/app/components/Tag";
import { TagTone } from "@/app/components/Tag/enum";
import Text from "@/app/components/Text";
import { MilestoneKind, TimelineSide } from "../../enum";
import { MilestoneItemProps } from "./interface";

const YEAR_CLASSES = "font-display font-semibold text-3xl leading-none md:text-5xl";

/**
 * One entry on the timeline. Mobile: marker on the left line, year above the
 * content. Desktop: content on `side`, year mirrored on the other side of the
 * centre line. Career entries get a card and a filled marker; life entries sit
 * on a soft panel with a hollow marker.
 */
const MilestoneItem: FC<MilestoneItemProps> = ({ milestone, side }: MilestoneItemProps): ReactElement => {
  const { year, title, description, tags, kind } = milestone;
  const isCareer = kind === MilestoneKind.Career;
  const isLeft = side === TimelineSide.Left;

  const content = (
    <>
      <Heading variant={HeadingVariant.Title} as="h4" className="pb-2">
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
    <Reveal
      as={RevealElement.Li}
      distance={60}
      amount={0.25}
      className="relative grid gap-3 pl-12 md:grid-cols-2 md:gap-x-16 md:pl-0"
    >
      <span
        aria-hidden
        className={`absolute left-4 top-1 size-4 -translate-x-1/2 rounded-full ring-4 ring-white md:left-1/2 md:top-3 ${
          isCareer ? "bg-gradient-to-br from-brignt-orange to-amber-600" : "border-2 border-slate-300 bg-white"
        }`}
      />

      <p className={`md:row-start-1 ${isLeft ? "md:col-start-2" : "md:col-start-1 md:text-right"}`}>
        <time dateTime={String(year)} className={YEAR_CLASSES}>
          {isCareer ? <GradientText>{year}</GradientText> : <span className="text-slate-500">{year}</span>}
        </time>
      </p>

      <div className={`md:row-start-1 ${isLeft ? "md:col-start-1" : "md:col-start-2"}`}>
        {isCareer ? (
          <Card variant={CardVariant.Outlined} className="p-6">
            {content}
          </Card>
        ) : (
          <div className="rounded-2xl bg-slate-50 p-6">{content}</div>
        )}
      </div>
    </Reveal>
  );
};

export default MilestoneItem;
