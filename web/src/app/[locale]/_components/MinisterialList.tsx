import React from "react";
import Pagination from "@/components/Pagination";
import { useLocale, useTranslations } from "next-intl";
import { MinisterailDecision } from "@/types/shared";

const ITEMS_PER_PAGE = 8;

interface Props {
  data: MinisterailDecision[];
}

const MinisterialList: React.FC<Props> = ({ data }) => {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [currentPage, setCurrentPage] = React.useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = data.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  if (!data || data.length === 0) {
    return (
      <section className="text-center text-gray-600 p-6">
        {t("common.error")}
      </section>
    );
  }

  return (
    <section className="bg-red min-h-screen pt-8 pb-20 px-1 sm:px-2">

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 py-4 px-4 w-full">

        {currentItems.map(({ id, title, number, issuedOn, year, description, file }) => (
          <div
            key={id}
           className="relative flex flex-col border border-white rounded-md group hover:shadow-md transition-shadow duration-300 ease-in-out 
           overflow-hidden p-4 bg-white aspect-square">
            {/* Download Icon */}
            {file && (
              <a
                download
                href={file}
                target="_blank"
                rel="noopener noreferrer"
                className={`absolute top-4 ${isRTL ? "left-4" : "right-4"}`}

              >
                <img src="/assets/common/Download icon.svg" alt={t("common.loading")} className="w-5 h-5" />
              </a>
            )}

            {/* Decorative Icon */}
            <img
              src="/assets/common/Square design icon.svg"
              alt=""
              aria-hidden="true"
              className={`w-4 h-4 mb-3 ${isRTL ? "ml-auto" : "mr-auto"}`}
            />

            {/* Title */}
            <h3 className="text-2xl font-semibold text-red-600">
              {title} {number} / {year}
            </h3>

            {/* Description */}
            <p className="text-gray-800 text-lg mb-4 mt-4">{description}</p>

            {/* Issued date & type label */}
            <div className="mt-auto flex justify-between text-xs text-gray-500 px-1 mb-3">
              <p>{t("pages.laws.IssuedOn")}{issuedOn}</p>
              <span className="text-red-500 font-semibold">
                {t("common.ministerialDecision", { defaultValue: "Ministerial Decision" })}
                
              </span>
            </div>

            {/* View Button */}
            {file && (
              <a
                href={file}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-[5px] bg-[#AF0A07] outline-2 outline-transparent px-6 py-3 text-white text-base font-bold hover:cursor-pointer hover:text-[#AF0A07] hover:outline-[#AF0A07] hover:bg-white transition duration-200 inline-block text-center"
              >
                {t("common.view", { defaultValue: "View" })}
              </a>
            )}

            {/* Watermark */}
            <img
              src="/assets/common/Background Design.svg"
              alt=""
              aria-hidden="true"
              className="absolute bottom-4 right-4 hidden lg:block rtl:-scale-x-100 transition-transform duration-300 ease-in-out group-hover:scale-[2.5] pointer-events-none z-0"
              width="250"
              height="250"
            />
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-10 flex justify-center">
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
      </div>

      {/* Showing X of Y */}
      <div
        className={`text-sm mt-6 text-[#677677] ${
          isRTL ? "text-right" : "text-left"
        }`}
      >
        {t("common.showing")}{" "}
        {Math.min(currentPage * ITEMS_PER_PAGE, data.length)}{" "}
        {t("common.of")} {data.length}
      </div>
    </section>
  );
};

export default MinisterialList;
