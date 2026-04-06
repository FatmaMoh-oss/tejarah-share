export interface StrapiInvestorGuide {
  investorGuideArabic: {
    url: string;
  };
  investorGuideEnglish: {
    url: string;
  };
}

export interface InvestorGuide {
  url: string;
}

export interface StrapiManagementTeam {
  id: number;
  nameArabic: string;
  nameEnglish: string;
  order: number;
}

export interface ManagementTeam {
  id: number;
  name: string;
  order: number;
}

export interface StrapiTeamMember {
  id: number;
  nameArabic: string;
  nameEnglish: string;
  positionTitleArabic: string;
  positionTitleEnglish: string;
  order: number;
  team: StrapiManagementTeam;
  image: { url: string };
}

export interface TeamMember {
  id: number;
  name: string;
  positionTitle: string;
  order: number;
  teamId: number;
  imageUrl: string;
}

export interface StrapiServicesGuide {
  servicesGuideArabic: {
    url: string;
  };
  servicesGuideEnglish: {
    url: string;
  };
}

export interface ServicesGuide {
  url: string;
}

export interface FileObject {
  id: number;
  documentId: string;
  name: string;
  url: string;
  ext: string;
  mime: string;
  size: number;
  // You can add more fields from the JSON if needed
}

export interface StrapiOpenData {
  id: number;
  fileNameEn: string | null;
  fileNameAr: string | null;
  descriptionAr: string;
  descriptionEn: string;
  fileUrlEn?: { url: string }[];
  fileUrlAr?: { url: string }[];
}

export interface OpenData { 
  id: number;
  fileName: string;
  fileUrls: string[];
  description: string;
   type?: string;
}

export interface StrapiRoyalDecrees {
  id: number;
  titleArabic: string;
  titleEnglish: string;
  number: number;
  year: number;
  issuedOn: string;
  DescriptionAr: string | null;
  DescriptionEn: string | null;
  type: string | null;
  file?: {
    url: string;
    name: string;
  } | null;
}


export interface RoyalDecrees {
  id: number;
  title: string;
  file: string; // full file URL
  fileName?: string;
  number: number;
  year: number;
  issuedOn: string;
  type: string | null;
  description: string | null;

}

export interface StrapiMinisterailDecision {
  id: number;
  titleArabic: string;
  titleEnglish: string;
  number: number;
  year: number;
  issuedOn: string;
  DescriptionAr: string | null;
  DescriptionEn: string | null;
  type: string | null;
  file?: {
    url: string;
    name: string;
  } | null;
}


export interface MinisterailDecision {
  id: number;
  title: string;
  file: string; // full file URL
  fileName?: string;
  number: number;
  year: number;
  issuedOn: string;
  type: string | null;
  description: string | null;

}
