"use client";
import React from "react";
import AboutOpenData from "../_components/AboutOpenData";
import OpenDataList from "@/app/[locale]/_components/OpenDataList";

const DataPage = () => {
  return (
    <main className="bg-white">
      <AboutOpenData />
      <OpenDataList />
    </main>
  );
};

export default DataPage;
