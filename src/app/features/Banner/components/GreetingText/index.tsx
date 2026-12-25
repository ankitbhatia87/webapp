"use client";

import { FC, ReactElement } from "react";

const GreetingText: FC = (): ReactElement => (
  <>
    <h2 className="text-2xl text-brignt-orange pb-6 uppercase tracking-wider md:text-4xl font-euclidCircularBRegular">
      Hello I&apos;m
    </h2>
    <h1 className="text-4xl text-slate-900 pb-6 font-semibold md:text-8xl font-display">
      Ankit Bhatia
    </h1>
  </>
);

export default GreetingText;
