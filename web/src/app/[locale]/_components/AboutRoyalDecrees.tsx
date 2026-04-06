"use client";
import React from "react";
import { useTranslations, useLocale } from "next-intl";
import LawsTabs from "../_components/LawsTabs";

export default function DataSection() {
  const t = useTranslations();
  return (
    <main>
    <div className="w-full">
      {/* Open Data */}

      <section className="bg-gray-50 mt-15 md:mt-18 h-[20rem]">
        <div
          dir="ltr"
          className="absolute w-full flex justify-between items-start px-4 pt-8 max-w-none 
          lg:max-w-full lg:container"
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
          <h1 className="my-5 text-gray-700">{t("pages.laws.shorttitle")}</h1>
          <h2 className="text-3xl font-bold">
            <span className="text-red-700">{t("pages.laws.title1")}</span>
            <span className="text-gray-700">{t("pages.laws.title2")}</span>
          </h2>
        </div>
        
      </section>
   <LawsTabs />
      
    </div>
   </main>
  );
   
}
