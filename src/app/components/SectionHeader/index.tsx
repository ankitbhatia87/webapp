"use client";

import { FC, ReactElement } from "react";
import Reveal from "../Reveal";
import { RevealElement } from "../Reveal/enum";
import Eyebrow from "../Eyebrow";
import Heading from "../Heading";
import { HeadingVariant } from "../Heading/enum";
import Text from "../Text";
import { TextVariant } from "../Text/enum";
import { SectionHeaderProps } from "./interface";

/** Eyebrow, display heading and lead paragraph that open a section; rises in on scroll. */
const SectionHeader: FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  headingId,
  className = ""
}: SectionHeaderProps): ReactElement => (
  <Reveal
    as={RevealElement.Header}
    distance={60}
    amount={0.4}
    className={`max-w-3xl pb-10 lg:pb-14 ${className}`}
  >
    <Eyebrow className="pb-4">{eyebrow}</Eyebrow>
    <Heading variant={HeadingVariant.Display} id={headingId} className="pb-5">
      {title}
    </Heading>
    {description && (
      <Text variant={TextVariant.Lead} className="max-w-2xl">
        {description}
      </Text>
    )}
  </Reveal>
);

export default SectionHeader;
