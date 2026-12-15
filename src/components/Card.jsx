import React from 'react'
import { useState } from "react";

const Card =({ card })=> {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article
      onClick={() => setIsOpen(!isOpen)}
      className="snap-center shrink-0 w-72 rounded-2xl border border-[#d4af37]/40 shadow-[inset_0_0_20px_#d4af3710] overflow-hidden flex flex-col  max-h-67 cursor-pointer select-none group"
    >
      <div className="relative flex items-center justify-center">
        <img
          src={card.image}
          alt={card.alt}
          className="relative z-10 h-full w-full block object-cover"
        />

        <span className="absolute top-0 left-0 z-34 text-[#d4af37] text-2xl font-bold font-['Clicker_Script',cursive] bg-[#04551c]/60 w-10 text-center rounded-[0_0_15px_0]">
          {card.id}
        </span>
        <div className="absolute inset-0 bg-[green]/10 z-10" />
      </div>

      <div
        className={`p-5 text-center flex flex-col gap-2 grow rounded-t-xl z-30 bg-linear-to-br from-[#062b20] via-[#001812] to-[#000f0b] ${
          isOpen ? "-mt-54" : "-mt-3"
        } group-hover:-mt-54 border-t border-t-[#dfb11b]/50 transition-all duration-500 ease-in-out`}
      >
        <h3 className="font-['Clicker_Script',cursive] text-2xl text-[#dfb11b]">
          {card.title}
        </h3>
        <p className="text-white/80 text-sm leading-relaxed font-['Comic_Relief',system-ui]">
          {card.text}
        </p>
        <p className="mt-auto pt-2 text-[#d4af37]/70 text-[10px] tracking-[0.25em] uppercase font-['Comic_Relief',system-ui]">
          {card.reference}
        </p>
      </div>
    </article>
  );
}


export default Card