"use client";
import { useEffect, useState } from "react";
import { caseInfo } from "@/lib/caseData";

export function DaysCounter() {
  const [label, setLabel] = useState<string>("calculando…");

  useEffect(() => {
    const disappeared = new Date(caseInfo.disappearance.isoDateTime);
    const now = new Date();
    const diffDays = Math.max(0, Math.floor((now.getTime() - disappeared.getTime()) / 86400000));
    setLabel(`${diffDays} ${diffDays === 1 ? "día desaparecidos" : "días desaparecidos"}`);
  }, []);

  return <span className="font-mono font-semibold text-red">{label}</span>;
}
