"use client";

import { FC, ReactElement } from "react";
import { motion } from "framer-motion";
import DynamicTextComp from "./components/DynamicText";
import ButtonLink from "@/app/components/ButtonLink";
import GreetingText from "./components/GreetingText";
import Image from "next/image";
import FloatingCards from "./components/FloatingCards";

const LINKEDIN_URL = "https://www.linkedin.com/in/bhatia87";

/**
 * The full-height hero (dotted texture on the muted page colour): greeting,
 * rotating role text, call to action and portrait with frosted floating cards.
 *
 * The portrait slides in from the same 50px offset at every width. It used to
 * read the viewport during render to skip the slide on phones, which made the
 * server and client markup differ (a hydration error); the banner clips its
 * overflow, so the slide is safe on narrow screens too.
 */
const Banner: FC = (): ReactElement => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      id="banner"
      className="min-h-[30rem] pt-12 lg:pt-0 lg:min-h-dvh relative grid grid-flow-row overflow-hidden"
    >
      <div className="absolute inset-0 z-0 h-full w-full bg-page-muted bg-[radial-gradient(var(--color-line)_3px,transparent_1px)] [background-size:6px_6px]"></div>
      <div className="grid justify-self-center max-w-screen-2xl w-full z-10 pt-8 xl:max-w-screen-xl lg:pl-14 lg:pr-24">
        <div className="flex flex-col items-end lg:flex-row lg:justify-center">
          <motion.div
            initial={{ y: -100 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 1 }}
            className="lg:w-5/12 w-full flex flex-col items-center lg:items-start lg:self-center lg:py-24"
          >
            <GreetingText />
            <DynamicTextComp className="w-full text-center lg:flex lg:gap-2 font-euclidCircularBLight whitespace-nowrap" />
            <ButtonLink href={LINKEDIN_URL} external>
              Say Hello!
            </ButtonLink>
          </motion.div>
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full lg:w-7/12 items-end flex justify-center lg:justify-end relative mt-6"
          >
            <Image
              src="/ankit.png"
              alt="Ankit Bhatia"
              className="relative z-20 w-[84%] md:w-[66%] lg:w-[112%] lg:max-w-185 lg:shrink-0"
              width={500}
              height={500}
              priority
            />
            <div className="absolute inset-0 z-30">
              <FloatingCards />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Banner;
