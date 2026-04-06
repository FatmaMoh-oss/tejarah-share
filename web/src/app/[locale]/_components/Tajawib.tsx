"use client";

import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import PrimaryButton from "@/components/Buttons/PrimaryButton";

export default function Tajawibsection() {
  const t = useTranslations();
  const locale = useLocale();

  const textDirection = locale === "ar" ? "rtl" : "ltr";

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[url('/assets/images/InvestorGuideBackground.jpg')] grid grid-cols-1 md:grid-cols-2">
        <div
          className={`flex flex-col justify-center p-[2rem] lg:p-[4rem] text-${textDirection}`}
        >
          <h1 className="text-white text-base font-normal mb-2">
            {t("pages.tajawib.title")}
          </h1>
          <p className="text-white text-3xl">
            <span className="font-bold">{t("pages.tajawib.description")}
              </span>
            </p>
          <a
            href="https://tajawob.om/p/home"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start"
          >
            <PrimaryButton
              buttonText={t("common.exploreOpportunities")}
              onClickAction={() => console.log("Click")}
              width="fit"
            />
          </a>
        </div>
        <div className="w-full lg:w-[50%] h-full flex flex-col lg:justify-center">
          <p className="text-white text-base font-normal mb-6 w-[80%] lg:w-[65%]">{t("pages.tajawib.description1")}</p>
        </div>
      </section>
    </div>
  );
}
