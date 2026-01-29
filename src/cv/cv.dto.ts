export interface CvExperienceDto {
  title: string;
  company: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface CvSkillDto {
  name: string;
  level?: number;
}

export interface CvDto {
  id: string;
  ownerId: string;
  title: string;
  summary: string;
  experiences: CvExperienceDto[];
  skills: CvSkillDto[];
  isPublic: boolean;
  createdAt?: string;
  updatedAt?: string;
}
