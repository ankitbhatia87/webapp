"use client";

import { FC, ReactElement, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FloatProps {
  className: string;
  duration: number;
  delay?: number;
  children: ReactNode;
}

// Gentle bob so the cards feel like they hover around the photo.
const Float: FC<FloatProps> = ({ className, duration, delay = 0, children }): ReactElement => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`absolute rounded-xl border border-zinc-700/70 bg-zinc-900/80 shadow-2xl shadow-black/60 backdrop-blur-md ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.4 + delay }}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

const CodeCard: FC = (): ReactElement => (
  <>
    <div className="flex gap-1.5 border-b border-zinc-700/70 px-3 py-2.5">
      <span className="h-2 w-2 rounded-full bg-red-500/80" />
      <span className="h-2 w-2 rounded-full bg-yellow-500/80" />
      <span className="h-2 w-2 rounded-full bg-green-500/80" />
    </div>
    <pre className="overflow-hidden px-4 py-3 font-mono text-[10.5px] leading-[1.7] text-zinc-300">
      <span className="text-orange-400">function</span> <span className="text-yellow-300">buildImpact</span>(problem) {"{"}
      {"\n  "}<span className="text-orange-400">const</span> scope = discoverConstraints();
      {"\n  "}<span className="text-orange-400">const</span> tradeoff = chooseArchitecture(scope);
      {"\n  "}<span className="text-orange-400">const</span> shipped = implement(tradeoff);
      {"\n  "}<span className="text-zinc-500">{"// then make it someone else's"}</span>
      {"\n  "}<span className="text-zinc-500">{"// problem to maintain, safely."}</span>
      {"\n  "}<span className="text-orange-400">return</span> {"{"} shipped, ownable: <span className="text-green-400">true</span> {"}"};
      {"\n}"}
    </pre>
  </>
);

const MetricCard: FC = (): ReactElement => (
  <div className="p-3 lg:p-4">
    <p className="pb-2 font-mono text-[9px] uppercase tracking-widest text-zinc-500 lg:text-[10px]">
      Proven result · Banxa
    </p>
    <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-[11px] lg:gap-y-1.5 lg:text-[13px]">
      <dt className="text-zinc-400">LCP before</dt>
      <dd className="font-mono font-semibold text-white">7.0s</dd>
      <dt className="text-zinc-400">LCP after</dt>
      <dd className="font-mono font-semibold text-green-400">3.0s</dd>
      <dt className="text-zinc-400">Fix</dt>
      <dd className="font-mono font-semibold text-white">API rework</dd>
    </dl>
  </div>
);

const ArchNode: FC<{ icon: string; label: string }> = ({ icon, label }): ReactElement => (
  <div className="flex flex-col items-center gap-1.5">
    <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange-400/15 text-sm text-orange-400 lg:h-8 lg:w-8">
      {icon}
    </span>
    <span className="text-[10px] text-zinc-400 lg:text-[11px]">{label}</span>
  </div>
);

const ArchCard: FC = (): ReactElement => (
  <div className="p-3 lg:p-4">
    <p className="pb-3 text-[11px] font-semibold text-zinc-200 lg:text-[12px]">
      Micro-frontend architecture · Sberbank / Novo
    </p>
    <div className="flex items-center justify-between">
      <ArchNode icon="⚛" label="React" />
      <span className="text-zinc-600">→</span>
      <ArchNode icon="◆" label="GraphQL" />
      <span className="text-zinc-600">→</span>
      <ArchNode icon="⬡" label="Services" />
    </div>
  </div>
);

// Three proof-point cards that float around the banner photo. Positions are
// relative to the photo column, which must be `relative`. Below lg the metric
// and architecture cards sit side by side over the bottom of the photo; the
// code card only shows from xl, where there is room beside the face.
const FloatingCards: FC = (): ReactElement => (
  <>
    <Float className="left-[-60px] top-[6%] hidden w-[330px] xl:block" duration={6}>
      <CodeCard />
    </Float>
    <Float
      className="bottom-3 right-2 w-[calc(50%-12px)] max-w-[220px] lg:bottom-auto lg:right-[-2%] lg:top-[52%] lg:w-[200px]"
      duration={7}
      delay={0.3}
    >
      <MetricCard />
    </Float>
    <Float
      className="bottom-3 left-2 w-[calc(50%-12px)] max-w-[260px] lg:bottom-[8%] lg:left-[2%] lg:w-[320px] xl:left-[10%] lg:max-w-none"
      duration={8}
      delay={0.6}
    >
      <ArchCard />
    </Float>
  </>
);

export default FloatingCards;
