"use client";

import { FC, ReactElement } from "react";
import Reveal from "@/app/components/Reveal";
import Float from "@/app/components/Float";
import Card from "@/app/components/Card";
import { CardVariant } from "@/app/components/Card/enum";
import { FloatingCardProps } from "./interface";

/** Light frosted card positioned over the banner photo: fades in once, then bobs gently. */
const FloatingCard: FC<FloatingCardProps> = ({
  children,
  className,
  duration,
  delay = 0
}: FloatingCardProps): ReactElement => (
  <Reveal once distance={20} amount={0} delay={0.4 + delay} className={`absolute ${className}`}>
    <Float duration={duration} delay={delay}>
      <Card variant={CardVariant.Glass}>{children}</Card>
    </Float>
  </Reveal>
);

export default FloatingCard;
