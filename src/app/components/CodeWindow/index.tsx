import { FC, ReactElement } from "react";
import { CodeWindowProps } from "./interface";

/** Editor-style window: traffic-light title bar above a monospace code block. For light surfaces; pair it with light-theme syntax colours (700 shades). */
const CodeWindow: FC<CodeWindowProps> = ({ children, className = "" }: CodeWindowProps): ReactElement => (
  <div className={className}>
    <div aria-hidden="true" className="flex gap-1.5 border-b border-slate-200 px-3 py-2.5">
      <span className="h-2 w-2 rounded-full bg-red-500/80" />
      <span className="h-2 w-2 rounded-full bg-yellow-500/80" />
      <span className="h-2 w-2 rounded-full bg-green-500/80" />
    </div>
    <pre className="overflow-hidden px-4 py-3 font-mono text-[10.5px] leading-[1.7] text-slate-700">
      {children}
    </pre>
  </div>
);

export default CodeWindow;
