import { useEffect, useState } from "react";
import { clientAxios } from "@/api/clientAxios";
import { RoyalDecrees, StrapiRoyalDecrees } from "@/types/shared";
import { useLocale } from "next-intl";

interface StrapiResponse {
  data: StrapiRoyalDecrees[];
}

const useRoyalDecrees = () => {
  const [royalDecrees, setRoyalDecrees] = useState<RoyalDecrees[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const locale = useLocale();

  useEffect(() => {
    const isArabic = locale === "ar";
    const baseUrl = process.env.NEXT_PUBLIC_STRAPI_BASE_URL ?? "";

    async function fetchData() {
      try {
        const res = await clientAxios<StrapiResponse>("/api/laws?populate=*");
        const data = res.data.data;
         
        const mapped = data.map((item) => {
        const file = item.file;
  console.log('File for id', item.id, ':', file);
        
          const fileUrl = file?.url
          
            ? file.url.startsWith("http")
              ? file.url
              : `${baseUrl}${file.url}`
            : "";

            const formattedIssuedOn = new Date(item.issuedOn).toLocaleDateString(locale, {
              year: "numeric",
              month: "long",
              day: "numeric",
});


          return {
            id: item.id,
    title: locale === "ar" ? item.titleArabic : item.titleEnglish,
    file: fileUrl,
    fileName: file?.name,
    number: item.number,
    year: item.year,
    issuedOn: formattedIssuedOn,
    description: locale === "ar" ? item.DescriptionAr : item.DescriptionEn,
    type: item.type ?? null,
          };
        });

        setRoyalDecrees(mapped);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch royal decrees", err);
        setError(err instanceof Error ? err : new Error("Unknown error"));
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [locale]);

  return { royalDecrees, isLoading, error };
};

export default useRoyalDecrees;
