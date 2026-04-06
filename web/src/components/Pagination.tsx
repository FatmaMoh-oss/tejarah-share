"use client";

import React from "react";
import LeftArrow from "@/components/icons/LeftArrow";
import RightArrow from "@/components/icons/RightArrow";
import { useLocale } from "next-intl";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center space-x-2"
    >
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`border-2 rounded-[1.5rem] p-3 border-[#9FA9AA] ${
          currentPage === 1
            ? "text-gray-400 cursor-not-allowed border-gray-300"
            : "text-red-700 hover:cursor-pointer border-red-700"
        }`}
        aria-label="Previous Page"
      >
        {isRTL ? <RightArrow /> : <LeftArrow />}
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 text-base font-bold ${
            page === currentPage
              ? "text-red-100 text-red-700"
              : "text-gray-700 hover:text-gray-100 border-transparent"
          }`}
          aria-label={`Page ${page}`}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`border-2 rounded-[1.5rem] p-3 border-[#9FA9AA] ${
          currentPage === totalPages
            ? "text-gray-400 cursor-not-allowed border-gray-300"
            : "text-red-700 hover:cursor-pointer border-red-700"
        }`}
        aria-label="Next Page"
      >
        {isRTL ? <LeftArrow /> : <RightArrow />}
      </button>
    </nav>
  );
};

export default Pagination;
