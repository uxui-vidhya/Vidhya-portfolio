"use client";

import { useEffect, useMemo, useState } from "react";
import { MatrixText } from "@/components/ui/matrix-text";

type RoleConfig = {
  text: string;
  matrixColor: string;
  matrixTextShadow: string;
  letterClassName: string;
  initialDelay: number;
  letterInterval: number;
  letterAnimationDuration: number;
};

const ROLES: RoleConfig[] = [
  {
    text: "Product Designer",
    matrixColor: "rgba(255, 77, 77, 0.9)",
    matrixTextShadow: "0 2px 10px rgba(255, 0, 0, 0.25)",
    letterClassName:
      "text-red-500 text-2xl md:text-[32px] font-bold font-space-mono w-[1ch]",
    initialDelay: 120,
    letterInterval: 50,
    letterAnimationDuration: 220,
  },
  {
    text: "Motion Designer",
    matrixColor: "rgba(56, 189, 248, 0.9)",
    matrixTextShadow: "0 2px 10px rgba(56, 189, 248, 0.35)",
    letterClassName:
      "text-sky-400 text-2xl md:text-[32px] font-bold font-space-mono w-[1ch]",
    initialDelay: 120,
    letterInterval: 50,
    letterAnimationDuration: 220,
  },
];

export function RoleMatrixTitle() {
  const [index, setIndex] = useState(0);

  const active = ROLES[index];

  const totalDuration = useMemo(() => {
    const base =
      active.initialDelay +
      active.text.length * active.letterInterval +
      active.letterAnimationDuration;
    return base + 600;
  }, [active]);

  useEffect(() => {
    const id = setTimeout(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, totalDuration);

    return () => clearTimeout(id);
  }, [totalDuration]);

  return (
    <MatrixText
      key={active.text + index}
      text={active.text}
      initialDelay={active.initialDelay}
      letterInterval={active.letterInterval}
      letterAnimationDuration={active.letterAnimationDuration}
      matrixColor={active.matrixColor}
      matrixTextShadow={active.matrixTextShadow}
      containerClassName="leading-none"
      letterClassName={active.letterClassName}
    />
  );
}

