import React, { useState } from "react";
import { useTranslations } from "next-intl";
import useRoyalDecrees from "@/hooks/useRoyalDecrees";
import useMinisterialDecisions from "@/hooks/useMinisterialDecisions";
import RoyalDecreesList from "./RoyalDecreesList";
import MinisterialList from "./MinisterialList";

const LawsTabs = () => {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<"royal" | "ministerial">("royal");

  const { royalDecrees, isLoading: loadingRoyal } = useRoyalDecrees();
  const { ministerialDecision , isLoading: loadingMinisterial } =
  useMinisterialDecisions();

  const currentData = activeTab === "royal" ? royalDecrees : ministerialDecision ;
  const isLoading = activeTab === "royal" ? loadingRoyal : loadingMinisterial;

  return (
    <section>
    <div className="p-4 max-w mx-auto">
  <div className="flex justify-center space-x-4">
    <button
      onClick={() => setActiveTab("royal")}
      className={`pb-2 text-sm transition-all border-b-2 ${
        activeTab === "royal"
          ? "text-red-600 font-semibold border-red-600"
          : "text-gray-500 border-transparent hover:text-red-600"
      }`}
    >
      {t("pages.lawtab.royaldecrees")}
    </button>

    <button
      onClick={() => setActiveTab("ministerial")}
      className={`pb-2 text-sm transition-all border-b-2 ${
        activeTab === "ministerial"
          ? "text-red-600 font-semibold border-red-600"
          : "text-gray-500 border-transparent hover:text-red-600"
      }`}
    >
      {t("pages.lawtab.legislation")}
    </button>
  </div>


      {isLoading ? (
        
        <MinisterialList data={currentData} />
      ) :(<RoyalDecreesList data={currentData} />)
      }
    </div>
    </section>
  );
};

export default LawsTabs;
