"use client";

import { FC, ReactElement, ReactNode, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Banner from "./features/Banner";
import Philosophy from "./features/Philosophy";
import Milestones from "./features/Milestones";
import Card from "./components/Card";
import { CardCommonData } from "./components/Button/interface";
import ScrollingText from "./features/ScrollingText";
import {
  qualityPerformanceLottieOptions,
  resultOrientedLottieOptions,
  teamworkLottieOptions,
  technologyLottieOptions
} from "./utils/lotties";

const Lottie = dynamic(() => import("react-lottie"), { ssr: false });

const Home: FC = (): ReactElement => {
  const [svgDimensions, setSvgDimensions] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });
  const textRef = useRef<SVGTextElement>(null);

  const cardsData: CardCommonData[] = [
    {
      id: 1,
      icon: <Lottie options={technologyLottieOptions} height={100} width={100} />,
      heading: "Technical Expertise",
      text: "Proficient in HTML, CSS, and JavaScript, I design intuitive, visually appealing interfaces."
    },
    {
      id: 2,
      icon: <Lottie options={teamworkLottieOptions} height={100} width={100} />,
      heading: "Teamwork",
      text: "Whether leading or contributing, I foster collaboration and continuous improvement."
    },
    {
      id: 3,
      icon: <Lottie options={resultOrientedLottieOptions} height={100} width={100} />,
      heading: "Result Oriented",
      text: "My problem-solving skills and efficient team management drive progress."
    },
    {
      id: 4,
      icon: <Lottie options={qualityPerformanceLottieOptions} height={100} width={100} />,
      heading: "Quality & Performance",
      text: "I ensure top-tier development with meticulous detail."
    }
  ];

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
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="px-6 lg:px-32 py-6 lg:py-16 grid gap-6 lg:gap-8 md:grid-cols-2 xl:grid-cols-4 bg-slate-200"
      >
        {cardsData.map((card): ReactNode => (
          <Card
            key={card.id}
            className="p-6"
            initial={{ y: 100 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex justify-start">
              <div>{card.icon}</div>
            </div>
            <h3 className="font-poppinsMedium">{card.heading}</h3>
            <p>{card.text}</p>
          </Card>
        ))}
      </motion.div>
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
