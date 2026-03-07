export type UserRole = "user" | "admin";

export interface UserFeatureFlagsDto {
  drive: boolean;
  files: boolean;
  photos: boolean;
  media: boolean;
  albums: boolean;
  shares: boolean;
  storage: boolean;
  calendar: boolean;
  weather: boolean;
  passwordManager: boolean;
  notes: boolean;
  mail: boolean;
  contacts: boolean;
  cv: boolean;
  monitoring: boolean;
}

export interface UserPublicProfileLinksDto {
  github?: string;
  linkedin?: string;
  researchGate?: string;
}

export interface UserDto {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  avatarUrl?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  bio?: string;
  mfaEnabled?: boolean;
  featureFlags?: UserFeatureFlagsDto;
  publicProfileLinks?: UserPublicProfileLinksDto;
  lastLoginAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateProfileRequestDto {
  displayName?: string;
  avatarUrl?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  bio?: string;
}
