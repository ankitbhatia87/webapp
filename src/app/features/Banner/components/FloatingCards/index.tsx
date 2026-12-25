"use client";

import { FC, ReactElement } from "react";
import CodeWindow from "@/app/components/CodeWindow";
import FloatingCard from "./components/FloatingCard";
import MetricCard from "./components/MetricCard";
import ArchitectureCard from "./components/ArchitectureCard";
import { BANXA_RESULT, IMPACT_SNIPPET, MICRO_FRONTEND_ARCHITECTURE } from "./data";

/**
 * Three proof-point cards floating around the banner photo. Positions are
 * relative to the photo column, which must be `relative`. Below lg the metric
 * and architecture cards sit side by side over the bottom of the photo; the
 * code card only shows from xl, where there is room beside the face.
 *
 * The code card sits above-left of the head so it never covers the face. Its
 * top is clamped: the photo column ends at the bottom of the full-height
 * banner, so its top is at 100dvh minus its own height, and on short screens
 * the card would otherwise rise past the banner's top edge and be clipped.
 */
const FloatingCards: FC = (): ReactElement => (
  <>
    <FloatingCard className="left-[-180px] top-[max(-17%,calc(100%-100dvh+24px))] hidden w-[330px] xl:block" duration={6}>
      <CodeWindow>{IMPACT_SNIPPET}</CodeWindow>
    </FloatingCard>
    <FloatingCard
      className="bottom-3 right-2 w-[calc(50%-12px)] max-w-[220px] lg:bottom-auto lg:right-[2%] lg:top-[26%] lg:w-[200px]"
      duration={7}
      delay={0.3}
    >
      <MetricCard {...BANXA_RESULT} />
    </FloatingCard>
    <FloatingCard
      className="bottom-3 left-2 w-[calc(50%-12px)] max-w-[260px] lg:bottom-[16%] lg:left-[2%] lg:w-[320px] xl:left-[10%] lg:max-w-none"
      duration={8}
      delay={0.6}
    >
      <ArchitectureCard {...MICRO_FRONTEND_ARCHITECTURE} />
    </FloatingCard>
  </>
);

export default FloatingCards;
