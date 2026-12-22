"use client";

import { FC, ReactElement } from "react";
import Card from "@/app/components/Card";
import { CardVariant } from "@/app/components/Card/enum";
import Eyebrow from "@/app/components/Eyebrow";
import Heading from "@/app/components/Heading";
import { HeadingVariant } from "@/app/components/Heading/enum";
import Reveal from "@/app/components/Reveal";
import Text from "@/app/components/Text";

const LINKEDIN_URL = "https://www.linkedin.com/in/bhatia87";

/** The end of the timeline: a "You are here" card with a call to action. */
const NowCard: FC = (): ReactElement => (
  <Reveal distance={60} amount={0.4} className="relative pl-12 pt-16 md:flex md:justify-center md:pl-0">
    {/* Mobile only: covers the timeline line below the marker so the line ends here. */}
    <span aria-hidden className="absolute bottom-0 left-4 top-20 w-1 -translate-x-1/2 bg-slate-100 md:hidden" />
    <span aria-hidden className="absolute left-4 top-16 z-10 flex size-4 -translate-x-1/2 md:left-1/2 md:-translate-y-1/2">
      <span className="absolute inline-flex size-full rounded-full bg-orange-400 opacity-75 motion-safe:animate-ping" />
      <span className="relative inline-flex size-4 rounded-full bg-gradient-to-br from-brignt-orange to-amber-600 ring-4 ring-slate-100" />
    </span>
    <Card variant={CardVariant.Outlined} className="w-full max-w-md p-6 md:p-8 md:text-center">
      <Eyebrow className="pb-2">Today</Eyebrow>
      <Heading variant={HeadingVariant.Title} as="h3" className="pb-2">
        You are here. So am I.
      </Heading>
      <Text>Let&rsquo;s connect and build something remarkable together.</Text>
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm text-white transition-colors duration-300 hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
      >
        Say hello on LinkedIn
        <span aria-hidden>&rarr;</span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Card>
  </Reveal>
);

export default NowCard;
