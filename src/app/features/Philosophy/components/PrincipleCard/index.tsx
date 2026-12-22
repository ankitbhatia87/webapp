"use client";

import { FC, ReactElement } from "react";
import Card from "@/app/components/Card";
import { CardVariant } from "@/app/components/Card/enum";
import GradientText from "@/app/components/GradientText";
import Heading from "@/app/components/Heading";
import { HeadingVariant } from "@/app/components/Heading/enum";
import Text from "@/app/components/Text";
import { PrincipleCardProps } from "./interface";

/** One PUREST principle: large decorative letter, title and description. */
const PrincipleCard: FC<PrincipleCardProps> = ({
  letter,
  title,
  description
}: PrincipleCardProps): ReactElement => (
  <Card variant={CardVariant.Outlined} className="h-full p-6 lg:p-8">
    <GradientText decorative className="inline-block pb-4 font-display font-semibold text-6xl leading-none">
      {letter}
    </GradientText>
    <Heading variant={HeadingVariant.Title} as="h3" className="pb-3">
      {title}
    </Heading>
    <Text>{description}</Text>
  </Card>
);

export default PrincipleCard;
