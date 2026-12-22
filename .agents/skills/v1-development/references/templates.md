# Templates

Copy-ready skeletons that follow V1 conventions. Replace the `Example` names and content.

## New section: `src/app/features/Example/`

`interface.ts`
```ts
export interface ExampleItem {
  /** Stable key for lists. */
  id: string;
  title: string;
  description: string;
}
```

`data.ts`
```ts
import { ExampleItem } from "./interface";

export const EXAMPLE_ITEMS: ExampleItem[] = [
  { id: "first", title: "First", description: "…" }
];
```

`components/ExampleCard/interface.ts`
```ts
import { ExampleItem } from "../../interface";

export type ExampleCardProps = Omit<ExampleItem, "id">;
```

`components/ExampleCard/index.tsx`
```tsx
"use client";

import { FC, ReactElement } from "react";
import Card from "@/app/components/Card";
import { CardVariant } from "@/app/components/Card/enum";
import Heading from "@/app/components/Heading";
import { HeadingVariant } from "@/app/components/Heading/enum";
import Text from "@/app/components/Text";
import { ExampleCardProps } from "./interface";

/** One example item: title and description on an outlined card. */
const ExampleCard: FC<ExampleCardProps> = ({ title, description }: ExampleCardProps): ReactElement => (
  <Card variant={CardVariant.Outlined} className="h-full p-6 lg:p-8">
    <Heading variant={HeadingVariant.Title} as="h3" className="pb-3">
      {title}
    </Heading>
    <Text>{description}</Text>
  </Card>
);

export default ExampleCard;
```

`index.tsx`
```tsx
"use client";

import { FC, ReactElement } from "react";
import GradientText from "@/app/components/GradientText";
import Reveal from "@/app/components/Reveal";
import { RevealElement } from "@/app/components/Reveal/enum";
import SectionHeader from "@/app/components/SectionHeader";
import ExampleCard from "./components/ExampleCard";
import { EXAMPLE_ITEMS } from "./data";

const HEADING_ID = "example-heading";
const COLUMNS = 3;

/**
 * "Example": what this section is for and anything non-obvious about it
 * (layout, motion, accessibility choices).
 */
const Example: FC = (): ReactElement => (
  <Reveal
    as={RevealElement.Section}
    duration={1}
    amount={0}
    id="example"
    aria-labelledby={HEADING_ID}
    className="relative scroll-mt-20 bg-white px-6 py-16 lg:px-32 lg:py-24"
  >
    <div className="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Eyebrow label"
        headingId={HEADING_ID}
        title={
          <>
            A heading with a <GradientText>highlight</GradientText>.
          </>
        }
        description="One or two sentences that set up the section."
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {EXAMPLE_ITEMS.map(({ id, ...item }, index) => (
          <Reveal key={id} as={RevealElement.Li} distance={80} delay={(index % COLUMNS) * 0.08}>
            <ExampleCard {...item} />
          </Reveal>
        ))}
      </ul>
    </div>
  </Reveal>
);

export default Example;
```

Then mount it in `src/app/page.tsx` at its place in the page story. Pick a background (`bg-white`, `bg-slate-50` or `bg-slate-100`) that differs from both neighbours.

## New atom: `src/app/components/Example/`

`enum.ts`
```ts
export enum ExampleTone {
  /** When to use this tone, and its contrast guarantee. */
  Accent = "accent",
  /** … */
  Neutral = "neutral"
}
```

`interface.ts`
```ts
import { ReactNode } from "react";
import { ExampleTone } from "./enum";

export interface ExampleProps {
  children: ReactNode;
  /** Defaults to Accent. */
  tone?: ExampleTone;
  className?: string;
}
```

`index.tsx` (no `"use client"` unless it needs hooks, motion or handlers)
```tsx
import { FC, ReactElement } from "react";
import { ExampleTone } from "./enum";
import { ExampleProps } from "./interface";

const TONE_CLASSES: Record<ExampleTone, string> = {
  [ExampleTone.Accent]: "text-orange-700",
  [ExampleTone.Neutral]: "text-slate-600"
};

/** What it is, and when to reach for it instead of a similar atom. */
const Example: FC<ExampleProps> = ({
  children,
  tone = ExampleTone.Accent,
  className = ""
}: ExampleProps): ReactElement => <span className={`${TONE_CLASSES[tone]} ${className}`}>{children}</span>;

export default Example;
```

Add the new atom to `references/components.md` in the same change.
