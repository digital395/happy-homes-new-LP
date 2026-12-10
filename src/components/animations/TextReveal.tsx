"use client";

import FoldText from "@/components/react-bits/FoldText";

type Props = { lead: string; mark?: string; className?: string };

/** Section heading in the design's "text + brick box" style, unfolded with React Bits FoldText. */
export default function TextReveal({ lead, mark, className = "" }: Props) {
  const fold = { splitBy: "word", trigger: "scroll", fontSize: "inherit", fontWeight: "inherit", stagger: 0.08, creaseShading: 0.3 } as const;

  return (
    <h2 className={`section-title ${className}`}>
      <FoldText {...fold} text={lead} />
      {mark && (
        <>
          {" "}
          <span className="title-mark">
            <FoldText {...fold} text={mark} />
          </span>
        </>
      )}
    </h2>
  );
}
