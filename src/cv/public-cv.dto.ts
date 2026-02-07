export interface PublicCvContactLinkDto {
  label: string;
  href: string;
  icon?: string;
}

export interface PublicCvTimelineEntryDto {
  dateLabel: string;
  title: string;
  institution: string;
  location?: string;
  summary?: string;
  bullets?: string[];
  logoUrl?: string;
}

export interface PublicCvSkillGroupDto {
  title: string;
  items: string[];
}

export interface PublicCvActivityDto {
  title: string;
  details?: string;
}

export interface PublicCvProfileDto {
  fullName: string;
  professionalTitle: string;
  subtitle?: string;
  orcidId?: string;
  profileImageUrl?: string;
  pdfUrl: string;
  contacts: PublicCvContactLinkDto[];
  education: PublicCvTimelineEntryDto[];
  experience: PublicCvTimelineEntryDto[];
  skillGroups: PublicCvSkillGroupDto[];
  activities: PublicCvActivityDto[];
}

export interface OrcidPublicWorkDto {
  title: string;
  year?: string;
  journal?: string;
  doi?: string;
  url?: string;
  type?: string;
}

export interface OrcidPublicWorksResponseDto {
  orcidId: string;
  fetchedAt: string;
  cache: {
    hit: boolean;
    expiresAt: string;
  };
  works: OrcidPublicWorkDto[];
}

export interface OrcidPublicProfileResponseDto {
  orcidId: string;
  fetchedAt: string;
  cache: {
    hit: boolean;
    expiresAt: string;
  };
  profile: {
    fullName?: string;
    biography?: string;
    affiliation?: string;
  };
}
