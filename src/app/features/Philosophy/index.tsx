"use client";

import { FC, ReactElement } from "react";
import Reveal from "@/app/components/Reveal";
import { RevealElement } from "@/app/components/Reveal/enum";
import SectionHeader from "@/app/components/SectionHeader";
import GradientText from "@/app/components/GradientText";
import PrincipleCard from "./components/PrincipleCard";
import { PRINCIPLES } from "./data";

const HEADING_ID = "purest-heading";

/**
 * "My Philosophy": the six PUREST principles. Like the rest of V1, the section
 * fades in and each card rises into place as it scrolls into view, with a short
 * left-to-right offset across each row of three.
 */
const Philosophy: FC = (): ReactElement => (
  <Reveal
    as={RevealElement.Section}
    duration={1}
    amount={0}
    id="purest"
    aria-labelledby={HEADING_ID}
    className="relative scroll-mt-20 bg-slate-50 px-6 py-16 lg:px-32 lg:py-24"
  >
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="My Philosophy"
        headingId={HEADING_ID}
        title={
          <>
            The <GradientText>PUREST</GradientText> approach to frontend excellence.
          </>
        }
        description="Six principles I hold every architecture decision to, each one earned on a real production system, not a whiteboard."
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {PRINCIPLES.map((principle, index) => (
          <Reveal
            key={principle.letter}
            as={RevealElement.Li}
            distance={80}
            delay={(index % 3) * 0.08}
          >
            <PrincipleCard {...principle} />
          </Reveal>
        ))}
      </ul>
    </div>
  </Reveal>
);

export default Philosophy;
