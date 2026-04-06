import React from "react";
import Pagination from "@/components/Pagination";
import { useLocale, useTranslations } from "next-intl";
import { RoyalDecrees } from "@/types/shared";
import { BiSearch } from "react-icons/bi";
import clsx from "clsx";

const ITEMS_PER_PAGE = 8;

interface Props {
  data: RoyalDecrees[];
}

const RoyalDecreesList: React.FC<Props> = ({ data }) => {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";

  const [searchTerm, setSearchTerm] = React.useState("");
  const [sortOrder, setSortOrder] = React.useState<"newest" | "oldest">("newest");
  const [currentPage, setCurrentPage] = React.useState(1);

  if (!data || data.length === 0) {
    return (
      <section className="text-center text-gray-600 p-6">
        {t("common.error")}
      </section>
    );
  }

  // Filter and sort data
  const filteredData = data
    .filter((item) =>
      `${item.title} ${item.number} ${item.description}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const dateA = new Date(a.issuedOn).getTime();
      const dateB = new Date(b.issuedOn).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Reset to first page when search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  return (
    <section className="bg-red min-h-screen pt-8 pb-20 px-1 sm:px-2">
      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10 w-full px-4">
        {/* Search */}
        <div className="relative flex-grow w-full">
          <input
            type="text"
            placeholder={t("common.placeholder")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={clsx(
              "border border-gray-300 rounded-sm py-2 pr-10 pl-4 w-full bg-white text-sm",
              isRTL ? "pr-4 pl-10 text-right" : "pl-10 pr-4 text-left"
            )}
          />
          <BiSearch
            className={clsx(
              "absolute top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5",
              isRTL ? "left-3" : "right-3"
            )}
          />
        </div>

        {/* Sort Order Dropdown */}
        <div className="relative w-full md:w-[200px]">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
            className="text-base w-full py-[0.54rem] px-[1rem] border border-gray-300 rounded-sm bg-white text-black"
          >
            <option value="newest">{t("common.newestFirst", { defaultValue: "Newest First" })}</option>
            <option value="oldest">{t("common.oldestFirst", { defaultValue: "Oldest First" })}</option>
          </select>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 py-4 px-4 w-full">
        {currentItems.map(({ id, title, number, issuedOn, year, description, file }) => (
          <div
            key={id}
            className="relative flex flex-col border border-white rounded-md group hover:shadow-md transition-shadow duration-300 ease-in-out 
            overflow-hidden p-4 bg-white aspect-square"
          >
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

            {/* IssuedOn & Label */}
            <div className="mt-auto flex justify-between text-xs text-gray-500 px-1 mb-3">
              <p>{t("pages.laws.IssuedOn")} {issuedOn}</p>
              <span className="text-red-500 font-semibold">
                {t("common.royalDecree", { defaultValue: "Royal Decree" })}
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

            {/* Background Icon */}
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
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      </div>

      {/* Showing x of y */}
      <div className={`text-sm mt-6 text-[#677677] ${isRTL ? "text-right" : "text-left"}`}>
        {t("common.showing")} {Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} {t("common.of")} {filteredData.length}
      </div>
    </section>
  );
};

export default RoyalDecreesList;
