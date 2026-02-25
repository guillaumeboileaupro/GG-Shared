export type CvDataSource = "orcid" | "rg" | "linkedin" | "manual";

export interface CvSectionsVisibilityDto {
  about: boolean;
  experience: boolean;
  publications: boolean;
  education: boolean;
  skills: boolean;
  contact: boolean;
}

export interface CvSourceSettingsDto {
  orcid: boolean;
  linkedin: boolean;
  researchgate: boolean;
}

export interface CvLinksDto {
  orcidId?: string;
  orcidUrl?: string;
  linkedinUrl?: string;
  researchGateUrl?: string;
  githubUrl?: string;
  email?: string;
}

export interface CvExperienceDto {
  id?: string;
  title: string;
  organization?: string;
  company?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  logoUrl?: string;
  source?: CvDataSource;
  hidden?: boolean;
}

export interface CvEducationDto {
  id?: string;
  degree: string;
  institution?: string;
  year?: string;
  logoUrl?: string;
  source?: CvDataSource;
  hidden?: boolean;
}

export interface CvPublicationDto {
  id?: string;
  title: string;
  venue?: string;
  year?: string;
  doi?: string;
  url?: string;
  source?: CvDataSource;
  hidden?: boolean;
}

export interface CvSkillDto {
  id?: string;
  name: string;
  level?: string;
  source?: CvDataSource;
  hidden?: boolean;
}

export interface CvDto {
  id: string;
  ownerId?: string;
  slug?: string;
  fullName?: string;
  subtitle?: string;
  profileImageUrl?: string;
  headline?: string;
  location?: string;
  affiliation?: string;
  bio?: string;
  contactSummary?: string;
  language?: string;
  pdfUrl?: string;
  links?: CvLinksDto;
  sectionsVisibility?: CvSectionsVisibilityDto;
  sourceSettings?: CvSourceSettingsDto;
  experiences: CvExperienceDto[];
  education?: CvEducationDto[];
  publications?: CvPublicationDto[];
  skills: CvSkillDto[];
  isPublic: boolean;
  createdAt?: string;
  updatedAt?: string;

  // Legacy compatibility fields
  title?: string;
  summary?: string;
  content?: string;
}

export interface UpdateCvRequestDto {
  slug?: string;
  isPublic?: boolean;
  fullName?: string;
  headline?: string;
  affiliation?: string;
  bio?: string;
  language?: string;
  links?: Partial<CvLinksDto>;
  sectionsVisibility?: Partial<CvSectionsVisibilityDto>;
  sourceSettings?: Partial<CvSourceSettingsDto>;
  experiences?: CvExperienceDto[];
  education?: CvEducationDto[];
  publications?: CvPublicationDto[];
  skills?: CvSkillDto[];

  // Legacy compatibility fields
  title?: string;
  summary?: string;
  content?: string;
}
