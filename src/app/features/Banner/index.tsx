"use client";

import { FC, ReactElement } from "react";
import { motion } from "framer-motion";
import DynamicTextComp from "./components/DynamicText";
import ABWButton from "@/app/components/Button";
import GreetingText from "./components/GreetingText";
import { ButtonType } from "@/app/components/Button/enum";
import Image from "next/image";
import ABWLink from "@/app/components/Link";
import FloatingCards from "./components/FloatingCards";

/**
 * The light, full-height hero (dotted texture on slate-100): greeting,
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
      <div className="absolute inset-0 z-0 h-full w-full bg-slate-100 bg-[radial-gradient(#e2e8f0_3px,transparent_1px)] [background-size:6px_6px]"></div>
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
            <ABWLink
              to=""
              href="https://www.linkedin.com/in/bhatia87"
              target="_blank"
              title="See the code here"
            >
              <ABWButton type={ButtonType.Primary} className="">
                Say Hello!
              </ABWButton>
            </ABWLink>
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
