import { useEffect, useState } from "react";
import { clientAxios } from "@/api/clientAxios";
import { StrapiOpenData, OpenData } from "@/types/shared.d";
import { useLocale } from "next-intl";

interface StrapiResponse {
  data: StrapiOpenData[];
  meta: any;
}

const useOpenData = () => {
  const [openData, setOpenData] = useState<OpenData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const locale = useLocale();

  useEffect(() => {
    const isArabic = locale === "ar";
    const baseUrl = process.env.NEXT_PUBLIC_STRAPI_BASE_URL ?? "";


    async function fetchOpenData() {
      try {
        const res = await clientAxios<StrapiResponse>(
          "/api/albyanat-almftwhts?populate=*"
        );

        console.log("Raw API response:", res.data); // <-- Check what you get

        const data: StrapiOpenData[] = res.data.data;

       

        const localizedData = data.map((item) => {
            const files = isArabic ? item.fileUrlAr : item.fileUrlEn;
            if (!Array.isArray(files) || files.length === 0) return null;

            const excelFiles = files.filter((file) =>
              /\.(xls|xlsx)$/i.test(file.url)
            );
            if (excelFiles.length === 0) return null;

            const fullUrls = excelFiles.map((file) =>
              file.url.startsWith("http") ? file.url : `${baseUrl}${file.url}`
            );

            return {
              id: item.id,
              fileName: isArabic
                ? item.fileNameAr ?? "Unnamed File"
                : item.fileNameEn ?? "Unnamed File",
              fileUrls: fullUrls,
              description: isArabic ? item.descriptionAr : item.descriptionEn,
            };
          })
          .filter(Boolean) as OpenData[];

        console.log("Parsed openData:", localizedData); // <-- See parsed data

        setOpenData(localizedData);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch open data files", err);
        setError(err instanceof Error ? err : new Error("Unknown error"));
      } finally {
        setIsLoading(false);
      }
    }

    fetchOpenData();
  }, [locale]);

  return { openData, isLoading, error };
};

export default useOpenData;
