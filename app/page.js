"use client";

import Image from "next/image";
import { useState } from "react";



export default function Home() {
  const [advice, setAdvice] = useState(null);

  const fetchAdvice = async () => {
    const res = await fetch("https://api.adviceslip.com/advice", { cache: "no-store" });
    const data = await res.json();
    setAdvice(data.slip);
  };

  if (!advice) fetchAdvice();

  return (
    <div className="flex items-center justify-center min-h-screen font-manrope text-white">
      <article className="px-6 py-10 flex flex-col justify-between bg-blue900 w-[90%] lg:min-w-1/4 lg:max-w-1/3 min-h-[300px] rounded-xl items-center gap-4 relative">
        {advice && (
          <>
            <h1 className="text-green300">Advice #{advice.id}</h1>
            <p className="text-[28px] text-center px-6">{advice.advice}</p>
          </>
        )}

        <div className="mb-2 relative w-full h-[20px]">
          <Image
            src="/pattern-divider-desktop.svg"
            alt="divider"
            fill
            style={{ objectFit: "contain" }}
          />
        </div>

        <div
          className="absolute -bottom-6 bg-green300 p-4 rounded-full cursor-pointer hover:[box-shadow:0_0_20px_5px_rgba(72,187,120,0.5)]"
          onClick={fetchAdvice}
        >
          <Image src="/icon-dice.svg" width={20} height={20} alt="dice" />
        </div>
      </article>
    </div>
  );
}
