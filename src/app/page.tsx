"use client";

import { FC, ReactElement, useEffect, useRef, useState } from "react";
import Banner from "./features/Banner";
import Philosophy from "./features/Philosophy";
import Skills from "./features/Skills";
import Milestones from "./features/Milestones";
import ScrollingText from "./features/ScrollingText";

const Home: FC = (): ReactElement => {
  const [svgDimensions, setSvgDimensions] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });
  const textRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const box = textRef.current.getBBox();
      setSvgDimensions({ width: box.width, height: box.height });
    }
  }, []);

  return (
    <>
      <Banner />
      <Philosophy />
      <Skills />
      <div className="flex relative bg-white pt-2 md:pt-4">
        <ScrollingText className="inline-block uppercase pt-4 pb-1 md:pb-2 whitespace-nowrap tracking-wide h-full text-4xl md:text-6xl font-poppinsMedium animate-marquee_rtl">
          <svg className="whitespace-nowrap relative" width={svgDimensions.width} height={svgDimensions.height}>
            <text x="0" y={svgDimensions.height - 5} fill="none" stroke="grey" className="whitespace-nowrap" ref={textRef}>
              &nbsp;Experienced Frontend Engineer Available For Hire •
            </text>
          </svg>
        </ScrollingText>
      </div>
      <div className="flex relative bg-white pb-2 md:pb-4">
        <ScrollingText className="inline-block uppercase pb-4 pt-1 md:pt-2 whitespace-nowrap h-full text-2xl md:text-4xl font-poppinsMedium animate-marquee_ltr text-black">
          &nbsp;HTML • CSS • JavaScript • React • Next.js • MERN Stack • Web Performance • Accessibility • Security • Scalable Architecture • Tech Leadership •
        </ScrollingText>
      </div>
      <Milestones />
    </>
  );
};

export default Home;
