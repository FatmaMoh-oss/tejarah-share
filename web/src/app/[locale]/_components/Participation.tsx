"use client";
import React from "react";
import { useTranslations } from "next-intl";

export default function ParicipationSection() {
  const t = useTranslations();
  return (
    <div className="w-full">
      {/* E-participation */}

      <section className="bg-[url('/assets/images/investorGuide.svg')] mt-22 md:mt-20 h-[20rem]">
        <div
          dir="ltr"
          className="absolute w-full flex justify-between items-start px-4 pt-8 max-w-none lg:max-w-full lg:container"
        >
          {/* Left Image */}
          <img
            src="/assets/common/about-page.svg"
            alt=""
            className="w-[265px] hidden lg:block"
            aria-hidden="true"
          />

          {/* Right Image (flipped manually) */}
          <img
            src="/assets/common/about-page.svg"
            alt=""
            className="w-[265px] hidden lg:block rotate-180"
            aria-hidden="true"
          />
        </div>
        <div className="flex flex-col p-[2rem] lg:p-[1rem] mx-auto max-w-4xl text-center">

          
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-white drop-shadow-lg mb-6">
            <span className="font-bold">{t("pages.participation.title")}</span>
        
          </h2>

          <p className="text-lg md:text-xl lg:text-2xl text-white drop-shadow-lg max-w-4xl">{t("pages.participation.description")}</p>
        </div>
      </section>
    </div>
  );
}
