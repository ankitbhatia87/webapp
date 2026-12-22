"use client";

import { FC, ReactElement } from "react";
import Card from "@/app/components/Card";
import { CardVariant } from "@/app/components/Card/enum";
import Heading from "@/app/components/Heading";
import { HeadingVariant } from "@/app/components/Heading/enum";
import Tag from "@/app/components/Tag";
import Text from "@/app/components/Text";
import { SkillCardProps } from "./interface";

/** One strength: icon, decorative number, title, description and tags. */
const SkillCard: FC<SkillCardProps> = ({ title, description, tags, icon, position }: SkillCardProps): ReactElement => (
  <Card variant={CardVariant.Outlined} className="flex h-full flex-col p-6 lg:p-7">
    <div className="flex items-start justify-between pb-6">
      <span className="flex size-12 items-center justify-center rounded-xl bg-orange-50 text-orange-700">{icon}</span>
      <span aria-hidden className="font-display font-semibold text-4xl leading-none text-slate-200">
        {String(position).padStart(2, "0")}
      </span>
    </div>
    <Heading variant={HeadingVariant.Title} as="h3" className="pb-3">
      {title}
    </Heading>
    <Text className="pb-5">{description}</Text>
    <ul className="mt-auto flex flex-wrap gap-2" aria-label="Tags">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  </Card>
);

export default SkillCard;
