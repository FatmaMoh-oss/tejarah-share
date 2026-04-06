"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import useOpenData from "@/hooks/useOpenData";
import Pagination from "@/components/Pagination";

const ITEMS_PER_PAGE = 4;

const OpenDataList = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";

  const initialPage = parseInt(searchParams.get("page") || "1", 10);
  const [currentPage, setCurrentPage] = useState(initialPage);

  const { openData, isLoading, error } = useOpenData();

  const totalPages = Math.ceil(openData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = openData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    router.push(`${pathname}?${params.toString()}`);
  };

  useEffect(() => {
    const pageFromUrl = parseInt(searchParams.get("page") || "1", 10);
    if (pageFromUrl !== currentPage) {
      setCurrentPage(pageFromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  if (isLoading) {
    return (
      <div className="text-center py-10">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-red-500 mx-auto mb-2" />
        <p>{t("common.loading")}</p>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-600">{t("common.error")}</p>;
  }

  if (openData.length === 0) {
    return <p className="text-center">{t("pages.data.nofiles")}</p>;
  }

  return (
    <section className="bg-white grid grid-cols-4 gap-4 mx-auto w-[90rem] p-6">
      <ul className="space-y-4 px-4 col-span-4">
        {currentItems.map(({ id, fileName, description, fileUrls }) => (
          <li key={id} className="flex justify-center">
            <div className="p-4 bg-white rounded shadow-md border border-gray-200 w-full max-w-screen-xl">
              <a
                href={fileUrls?.[0]}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-700 flex items-center hover:underline font-bold"
              >
                <div className="w-6 h-6 mr-3">
                  <img
                    src="/assets/common/Icon.svg"
                    alt="file icon"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span>{fileName || t("pages.data.unnamedfile")}</span>
              </a>

              {description && (
                <p className="text-gray-700 mt-2">{description}</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* Pagination */}
      <div className="col-span-4 mt-10 flex justify-center">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
        />
      </div>

      {/* Showing count */}
      <div
        className={`col-span-4 text-sm mt-6 px-4 text-${
          isRTL ? "right" : "left"
        } text-[#677677]`}
      >
        {t("common.showing")}{" "}
        {Math.min(currentPage * ITEMS_PER_PAGE, openData.length)}{" "}
        {t("common.of")} {openData.length}
      </div>

      {/* Logo */}
      <div className="col-span-4 flex justify-end items-center w-full px-4 mt-12">
        <img
          src="/assets/common/logoLong.svg"
          alt="Logo"
          className="hidden lg:block rtl:-scale-x-100"
          aria-hidden="true"
        />
      </div>
    </section>
  );
};

export default OpenDataList;
